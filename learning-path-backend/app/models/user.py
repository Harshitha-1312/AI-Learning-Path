from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class UserRegister(BaseModel):
    """Request model for user registration"""
    name: str
    email: str
    password: str


class UserLogin(BaseModel):
    """Request model for user login"""
    email: str
    password: str


class UserResponse(BaseModel):
    """Response model for user data (no password)"""
    id: str
    name: str
    email: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    """Response model after successful authentication"""
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
