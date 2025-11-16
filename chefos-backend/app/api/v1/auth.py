"""
Authentication API Endpoints
Handles user registration, login, token refresh, and logout.
"""

from fastapi import APIRouter, Depends, HTTPException, status, Response
from fastapi.security import OAuth2PasswordRequestForm
from pymongo.database import Database
from datetime import datetime
from typing import Dict

from app.db.connection import get_db
from app.models.user import UserCreate, UserInDB, UserLogin, UserResponse, get_password_hash, verify_password
from app.auth.security import create_access_token, create_refresh_token, decode_token, Token, TokenRefresh

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def register(user_data: UserCreate, db: Database = Depends(get_db)):
    """
    Register a new user.

    Args:
        user_data: User registration data
        db: Database connection

    Returns:
        Created user information

    Raises:
        HTTPException: If username or email already exists
    """
    users_collection = db["users"]

    # Check if username already exists
    existing_user = users_collection.find_one({"username": user_data.username})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already registered"
        )

    # Check if email already exists
    existing_email = users_collection.find_one({"email": user_data.email})
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Create user document
    user_dict = user_data.model_dump(exclude={"password"})
    user_dict["password_hash"] = get_password_hash(user_data.password)
    user_dict["user_role"] = "Standard Chef"
    user_dict["is_online"] = False
    user_dict["is_banned"] = False
    user_dict["is_verified"] = False
    user_dict["profile_completion"] = calculate_profile_completion(user_dict)
    user_dict["created_at"] = datetime.utcnow()
    user_dict["updated_at"] = datetime.utcnow()
    user_dict["followers_count"] = 0
    user_dict["following_count"] = 0
    user_dict["posts_count"] = 0
    user_dict["blocked_users"] = []
    user_dict["muted_users"] = []
    user_dict["allow_dm_from"] = "everyone"
    user_dict["show_online_status"] = True

    # Insert into database
    result = users_collection.insert_one(user_dict)
    user_dict["_id"] = str(result.inserted_id)

    # Return user response (excluding sensitive data)
    return UserResponse(
        id=user_dict["_id"],
        username=user_dict["username"],
        email=user_dict["email"],
        first_name=user_dict.get("first_name"),
        last_name=user_dict.get("last_name"),
        bio=user_dict.get("bio"),
        profile_photo_url=user_dict.get("profile_photo_url"),
        cover_photo_url=user_dict.get("cover_photo_url"),
        expertise_area=user_dict.get("expertise_area"),
        user_role=user_dict["user_role"],
        is_online=user_dict["is_online"],
        followers_count=user_dict["followers_count"],
        following_count=user_dict["following_count"],
        posts_count=user_dict["posts_count"],
        created_at=user_dict["created_at"],
        profile_completion=user_dict["profile_completion"]
    )


@router.post("/login", response_model=Token)
async def login(
    response: Response,
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Database = Depends(get_db)
):
    """
    User login endpoint.

    Args:
        response: FastAPI response object for setting cookies
        form_data: Login credentials (username field contains email)
        db: Database connection

    Returns:
        Access and refresh tokens

    Raises:
        HTTPException: If credentials are invalid or user is banned
    """
    users_collection = db["users"]

    # Find user by email (OAuth2PasswordRequestForm uses 'username' field)
    user = users_collection.find_one({"email": form_data.username})

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Verify password
    if not verify_password(form_data.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Check if user is banned
    if user.get("is_banned", False):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account has been banned"
        )

    # Create tokens
    token_data = {
        "sub": str(user["_id"]),
        "username": user["username"],
        "role": user.get("user_role", "Standard Chef")
    }

    access_token = create_access_token(data=token_data)
    refresh_token = create_refresh_token(data=token_data)

    # Set refresh token as HttpOnly cookie
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        max_age=60 * 60 * 24 * 60,  # 60 days
        secure=True,  # Set to True in production with HTTPS
        samesite="lax"
    )

    # Update user's online status
    users_collection.update_one(
        {"_id": user["_id"]},
        {"$set": {"is_online": True, "updated_at": datetime.utcnow()}}
    )

    return Token(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer"
    )


@router.post("/refresh", response_model=Token)
async def refresh_token(token_data: TokenRefresh, db: Database = Depends(get_db)):
    """
    Refresh access token using refresh token.

    Args:
        token_data: Refresh token
        db: Database connection

    Returns:
        New access and refresh tokens

    Raises:
        HTTPException: If refresh token is invalid
    """
    try:
        payload = decode_token(token_data.refresh_token)

        # Verify it's a refresh token
        if payload.get("type") != "refresh":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token type"
            )

        user_id = payload.get("sub")
        username = payload.get("username")
        role = payload.get("role")

        # Create new tokens
        token_payload = {
            "sub": user_id,
            "username": username,
            "role": role
        }

        new_access_token = create_access_token(data=token_payload)
        new_refresh_token = create_refresh_token(data=token_payload)

        return Token(
            access_token=new_access_token,
            refresh_token=new_refresh_token,
            token_type="bearer"
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid refresh token: {str(e)}"
        )


@router.post("/logout")
async def logout(response: Response):
    """
    User logout endpoint.
    Clears refresh token cookie.

    Args:
        response: FastAPI response object

    Returns:
        Success message
    """
    response.delete_cookie(key="refresh_token")

    return {"message": "Successfully logged out"}


def calculate_profile_completion(user_dict: Dict) -> int:
    """
    Calculate profile completion percentage.

    Args:
        user_dict: User data dictionary

    Returns:
        Completion percentage (0-100)
    """
    fields = [
        "first_name",
        "last_name",
        "bio",
        "profile_photo_url",
        "cover_photo_url",
        "expertise_area",
        "city",
        "country"
    ]

    completed_fields = sum(1 for field in fields if user_dict.get(field))
    total_fields = len(fields) + 2  # +2 for username and email (always present)

    return int((completed_fields + 2) / total_fields * 100)
