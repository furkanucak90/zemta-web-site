"""
Follow/Network Data Models
Defines follower/following relationship structures.
"""

from pydantic import BaseModel, Field
from datetime import datetime
from bson import ObjectId


class FollowInDB(BaseModel):
    """Follow relationship model as stored in database."""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    follower_id: str = Field(..., description="User who follows")
    followed_id: str = Field(..., description="User who is being followed")
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "507f1f77bcf86cd799439011",
                "follower_id": "507f1f77bcf86cd799439012",
                "followed_id": "507f1f77bcf86cd799439013"
            }
        }


class FollowResponse(BaseModel):
    """Follow relationship for API responses."""
    id: str
    follower_id: str
    followed_id: str
    created_at: datetime

    class Config:
        from_attributes = True


class UserFollowInfo(BaseModel):
    """User information with follow status."""
    id: str
    username: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    profile_photo_url: Optional[str] = None
    expertise_area: Optional[str] = None
    is_following: bool = False  # Whether current user follows this user
    followers_count: int = 0
    following_count: int = 0

    class Config:
        from_attributes = True
