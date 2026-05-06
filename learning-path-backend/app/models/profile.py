from pydantic import BaseModel, Field, validator
from typing import Optional
from datetime import datetime
from uuid import UUID


class ProfileBase(BaseModel):
    """Base profile model"""
    learning_goal: str = Field(..., min_length=10, description="Learning goal (min 10 characters)")
    experience_level: str = Field(..., description="Experience level: Beginner, Intermediate, or Advanced")
    hours_per_week: int = Field(..., ge=1, le=40, description="Available hours per week (1-40)")
    learning_style: str = Field(..., description="Learning style preference")
    constraints: Optional[str] = Field(None, description="Additional constraints or preferences")
    
    @validator('experience_level')
    def validate_experience_level(cls, v):
        allowed = ['Beginner', 'Intermediate', 'Advanced']
        if v not in allowed:
            raise ValueError(f'Experience level must be one of: {", ".join(allowed)}')
        return v
    
    @validator('learning_style')
    def validate_learning_style(cls, v):
        allowed = ['Visual learner', 'Reading-focused', 'Hands-on practice', 'Mixed']
        if v not in allowed:
            raise ValueError(f'Learning style must be one of: {", ".join(allowed)}')
        return v


class ProfileCreate(ProfileBase):
    """Model for creating a profile"""
    pass


class ProfileUpdate(BaseModel):
    """Model for updating a profile"""
    learning_goal: Optional[str] = Field(None, min_length=10)
    experience_level: Optional[str] = None
    hours_per_week: Optional[int] = Field(None, ge=1, le=40)
    learning_style: Optional[str] = None
    constraints: Optional[str] = None


class ProfileResponse(ProfileBase):
    """Model for profile response"""
    id: UUID
    created_at: datetime
    
    class Config:
        from_attributes = True
