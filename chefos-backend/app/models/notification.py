"""
Notification Data Models
Defines notification-related data structures.
"""

from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from enum import Enum
from bson import ObjectId


class NotificationType(str, Enum):
    """Enum for notification types."""
    LIKE = "LIKE"
    COMMENT = "COMMENT"
    FOLLOW = "FOLLOW"
    MENTION = "MENTION"
    REPOST = "REPOST"
    GASTRO_AI_TIP = "GASTRO_AI_TIP"
    CERTIFICATE_EXPIRY = "CERTIFICATE_EXPIRY"
    SYSTEM = "SYSTEM"


class NotificationInDB(BaseModel):
    """Notification model as stored in database."""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    recipient_user_id: str = Field(..., description="User who receives the notification")
    sender_user_id: Optional[str] = None  # None for system notifications
    notification_type: NotificationType
    post_id: Optional[str] = None  # Related post (for likes, comments, etc.)
    comment_id: Optional[str] = None  # Related comment
    message: str = Field(..., max_length=500)
    is_read: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "507f1f77bcf86cd799439011",
                "recipient_user_id": "507f1f77bcf86cd799439012",
                "sender_user_id": "507f1f77bcf86cd799439013",
                "notification_type": "LIKE",
                "post_id": "507f1f77bcf86cd799439014",
                "message": "John liked your post",
                "is_read": False
            }
        }


class NotificationResponse(BaseModel):
    """Notification model for API responses."""
    id: str
    recipient_user_id: str
    sender_user_id: Optional[str] = None
    sender_username: Optional[str] = None
    sender_profile_photo: Optional[str] = None
    notification_type: NotificationType
    post_id: Optional[str] = None
    comment_id: Optional[str] = None
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True


class NotificationCreate(BaseModel):
    """Model for creating a notification."""
    recipient_user_id: str
    sender_user_id: Optional[str] = None
    notification_type: NotificationType
    post_id: Optional[str] = None
    comment_id: Optional[str] = None
    message: str = Field(..., max_length=500)
