from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from uuid import UUID


class Resource(BaseModel):
    """Learning resource model"""
    type: str = Field("article", description="Resource type: article, video, course, book, documentation")
    title: str = "Unknown Resource"
    url: str = "#"
    description: str = "No description provided"


class Topic(BaseModel):
    """Learning topic model"""
    title: str
    description: str
    estimated_hours: int
    resources: List[Resource]
    prerequisites: List[str] = Field(default_factory=list)


class Phase(BaseModel):
    """Learning phase model"""
    phase_number: int
    title: str
    duration_weeks: int
    description: str
    topics: List[Topic]


class CurriculumData(BaseModel):
    """Complete curriculum data structure"""
    learning_goal: str
    total_duration_weeks: int
    phases: List[Phase]
    milestones: List[str]


class CurriculumCreate(BaseModel):
    """Model for creating a curriculum"""
    profile_id: UUID


class CurriculumUpdate(BaseModel):
    """Model for updating a curriculum"""
    curriculum_data: CurriculumData
    version: Optional[int] = None


class CurriculumResponse(BaseModel):
    """Model for curriculum response"""
    id: UUID
    profile_id: UUID
    curriculum_data: CurriculumData
    version: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
