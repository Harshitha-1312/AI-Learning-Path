from pydantic import BaseModel, Field
from typing import List
from datetime import datetime
from uuid import UUID


class ChatMessageBase(BaseModel):
    """Base chat message model"""
    role: str = Field(..., description="Message role: user or assistant")
    content: str


class ChatMessageCreate(BaseModel):
    """Model for creating a chat message"""
    curriculum_id: UUID
    content: str


class ChatMessageResponse(ChatMessageBase):
    """Model for chat message response"""
    id: UUID
    curriculum_id: UUID
    timestamp: datetime
    
    class Config:
        from_attributes = True


class ChatHistoryResponse(BaseModel):
    """Model for chat history response"""
    messages: List[ChatMessageResponse]
