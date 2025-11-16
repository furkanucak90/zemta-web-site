"""
User Data Models
Defines user-related data structures and password hashing utilities.
"""

from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime
from passlib.context import CryptContext
from bson import ObjectId

# Bcrypt password hashing context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# Helper functions for password hashing
def get_password_hash(password: str) -> str:
    """Hash a password using bcrypt."""
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash."""
    return pwd_context.verify(plain_password, hashed_password)


class PyObjectId(ObjectId):
    """Custom ObjectId type for Pydantic models."""
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")


class UserBase(BaseModel):
    """Base user model with common fields."""
    username: str = Field(..., min_length=3, max_length=30)
    email: EmailStr
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    bio: Optional[str] = Field(None, max_length=300)
    profile_photo_url: Optional[str] = None
    cover_photo_url: Optional[str] = None
    expertise_area: Optional[str] = None  # Uzmanlık alanı
    city: Optional[str] = None
    country: Optional[str] = None


class UserCreate(UserBase):
    """Model for user registration."""
    password: str = Field(..., min_length=8)


class UserUpdate(BaseModel):
    """Model for user profile updates."""
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    bio: Optional[str] = Field(None, max_length=300)
    profile_photo_url: Optional[str] = None
    cover_photo_url: Optional[str] = None
    expertise_area: Optional[str] = None
    city: Optional[str] = None
    country: Optional[str] = None


class UserInDB(UserBase):
    """User model as stored in database."""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    password_hash: str
    user_role: str = "Standard Chef"  # "Admin" or "Standard Chef"
    is_online: bool = False
    is_banned: bool = False
    is_verified: bool = False
    profile_completion: int = 0  # Percentage (0-100)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    # Social metrics
    followers_count: int = 0
    following_count: int = 0
    posts_count: int = 0

    # Privacy settings
    allow_dm_from: str = "everyone"  # "everyone", "followers", "none"
    show_online_status: bool = True

    # Lists
    blocked_users: List[str] = Field(default_factory=list)
    muted_users: List[str] = Field(default_factory=list)

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "507f1f77bcf86cd799439011",
                "username": "chef_john",
                "email": "john@example.com",
                "first_name": "John",
                "last_name": "Doe",
                "bio": "Professional chef with 10 years experience",
                "user_role": "Standard Chef",
                "expertise_area": "Italian Cuisine"
            }
        }


class UserResponse(BaseModel):
    """User model for API responses (excludes sensitive data)."""
    id: str
    username: str
    email: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    bio: Optional[str] = None
    profile_photo_url: Optional[str] = None
    cover_photo_url: Optional[str] = None
    expertise_area: Optional[str] = None
    user_role: str
    is_online: bool
    followers_count: int
    following_count: int
    posts_count: int
    created_at: datetime
    profile_completion: int

    class Config:
        from_attributes = True


class UserLogin(BaseModel):
    """Model for user login."""
    email: EmailStr
    password: str


class PasswordChange(BaseModel):
    """Model for password change."""
    old_password: str
    new_password: str = Field(..., min_length=8)
