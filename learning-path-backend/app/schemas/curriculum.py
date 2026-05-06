from sqlalchemy import Column, Integer, DateTime, ForeignKey, Text, JSON, String
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.database import Base


class Curriculum(Base):
    """Curriculum database model"""
    
    __tablename__ = "curricula"
    
    # SQLite compatible types
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    profile_id = Column(String(36), ForeignKey("profiles.id"), nullable=False)
    curriculum_data = Column(JSON, nullable=False)
    version = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    profile = relationship("Profile", back_populates="curricula")
    chat_messages = relationship("ChatMessage", back_populates="curriculum", cascade="all, delete-orphan")
    progress_items = relationship("Progress", back_populates="curriculum", cascade="all, delete-orphan")
