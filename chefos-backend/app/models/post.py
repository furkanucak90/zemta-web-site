"""
Post Data Models
Defines post/content-related data structures.
"""

from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum
from bson import ObjectId


class ContentType(str, Enum):
    """Enum for content types."""
    TEXT = "TEXT"
    PHOTO = "PHOTO"
    VIDEO = "VIDEO"


class PostStatus(str, Enum):
    """Enum for post status."""
    PUBLISHED = "PUBLISHED"
    DRAFT = "DRAFT"
    SCHEDULED = "SCHEDULED"


class PostCreate(BaseModel):
    """Model for creating a new post."""
    content_type: ContentType
    text_content: Optional[str] = Field(None, max_length=2000)
    media_urls: Optional[List[str]] = Field(default_factory=list)
    status: PostStatus = PostStatus.PUBLISHED
    scheduled_at: Optional[datetime] = None


class PostUpdate(BaseModel):
    """Model for updating a post."""
    text_content: Optional[str] = Field(None, max_length=2000)
    media_urls: Optional[List[str]] = None


class PostInDB(BaseModel):
    """Post model as stored in database."""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    user_id: str = Field(..., description="ID of the post creator")
    content_type: ContentType
    text_content: Optional[str] = None
    media_urls: List[str] = Field(default_factory=list)
    status: PostStatus = PostStatus.PUBLISHED
    scheduled_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    # Interaction metrics
    likes_count: int = 0
    comments_count: int = 0
    reposts_count: int = 0
    views_count: int = 0

    # Lists for tracking interactions
    liked_by: List[str] = Field(default_factory=list)  # User IDs who liked

    # Hashtags and mentions
    hashtags: List[str] = Field(default_factory=list)
    mentioned_users: List[str] = Field(default_factory=list)

    # Moderation
    is_reported: bool = False
    report_count: int = 0

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "507f1f77bcf86cd799439011",
                "user_id": "507f1f77bcf86cd799439012",
                "content_type": "TEXT",
                "text_content": "Just finished an amazing pasta dish!",
                "status": "PUBLISHED",
                "likes_count": 42,
                "comments_count": 5
            }
        }


class PostResponse(BaseModel):
    """Post model for API responses."""
    id: str
    user_id: str
    username: str  # Added from joined user data
    user_profile_photo: Optional[str] = None  # Added from joined user data
    content_type: ContentType
    text_content: Optional[str] = None
    media_urls: List[str] = Field(default_factory=list)
    status: PostStatus
    created_at: datetime
    likes_count: int
    comments_count: int
    reposts_count: int
    views_count: int
    is_liked_by_current_user: bool = False  # Calculated field
    hashtags: List[str] = Field(default_factory=list)

    class Config:
        from_attributes = True


class Comment(BaseModel):
    """Comment model."""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    post_id: str
    user_id: str
    text: str = Field(..., max_length=500)
    parent_comment_id: Optional[str] = None  # For threaded comments
    created_at: datetime = Field(default_factory=datetime.utcnow)
    likes_count: int = 0
    replies_count: int = 0

    class Config:
        populate_by_name = True


class CommentCreate(BaseModel):
    """Model for creating a comment."""
    post_id: str
    text: str = Field(..., max_length=500)
    parent_comment_id: Optional[str] = None


class CommentResponse(BaseModel):
    """Comment model for API responses."""
    id: str
    post_id: str
    user_id: str
    username: str
    user_profile_photo: Optional[str] = None
    text: str
    parent_comment_id: Optional[str] = None
    created_at: datetime
    likes_count: int
    replies_count: int

    class Config:
        from_attributes = True
