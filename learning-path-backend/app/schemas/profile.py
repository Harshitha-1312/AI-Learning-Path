from sqlalchemy import Column, String, Integer, Text, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.database import Base


class Profile(Base):
    """User profile database model"""
    
    __tablename__ = "profiles"
    
    # SQLite uses String for UUID
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    learning_goal = Column(Text, nullable=False)
    experience_level = Column(String(50), nullable=False)
    hours_per_week = Column(Integer, nullable=False)
    learning_style = Column(String(50), nullable=False)
    constraints = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    curricula = relationship("Curriculum", back_populates="profile", cascade="all, delete-orphan")
