from sqlalchemy import Column, Integer, Boolean, DateTime, ForeignKey, String
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.database import Base


class Progress(Base):
    """Progress tracking database model"""
    
    __tablename__ = "progress"
    
    # SQLite compatible types
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    curriculum_id = Column(String(36), ForeignKey("curricula.id"), nullable=False)
    phase_number = Column(Integer, nullable=False)
    topic_index = Column(Integer, nullable=False)
    completed = Column(Boolean, default=False)
    completed_at = Column(DateTime, nullable=True)
    
    # Relationships
    curriculum = relationship("Curriculum", back_populates="progress_items")
