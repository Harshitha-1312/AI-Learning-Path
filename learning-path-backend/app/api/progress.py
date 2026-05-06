from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID
from datetime import datetime
from app.database import get_db
from app.schemas.progress import Progress
from app.schemas.curriculum import Curriculum

router = APIRouter(prefix="/api/progress", tags=["progress"])


@router.put("/topic/{curriculum_id}/{phase_number}/{topic_index}")
def mark_topic_complete(
    curriculum_id: UUID,
    phase_number: int,
    topic_index: int,
    completed: bool,
    db: Session = Depends(get_db)
):
    """Mark a topic as complete or incomplete"""
    
    # Check if curriculum exists
    curriculum = db.query(Curriculum).filter(Curriculum.id == curriculum_id).first()
    if not curriculum:
        raise HTTPException(status_code=404, detail="Curriculum not found")
    
    # Find or create progress record
    progress = db.query(Progress).filter(
        Progress.curriculum_id == curriculum_id,
        Progress.phase_number == phase_number,
        Progress.topic_index == topic_index
    ).first()
    
    if not progress:
        progress = Progress(
            curriculum_id=curriculum_id,
            phase_number=phase_number,
            topic_index=topic_index,
            completed=completed,
            completed_at=datetime.utcnow() if completed else None
        )
        db.add(progress)
    else:
        progress.completed = completed
        progress.completed_at = datetime.utcnow() if completed else None
    
    db.commit()
    return {"success": True, "completed": completed}


@router.get("/{curriculum_id}")
def get_progress_stats(curriculum_id: UUID, db: Session = Depends(get_db)):
    """Get progress statistics for a curriculum"""
    
    # Check if curriculum exists
    curriculum = db.query(Curriculum).filter(Curriculum.id == curriculum_id).first()
    if not curriculum:
        raise HTTPException(status_code=404, detail="Curriculum not found")
    
    # Get all progress records
    progress_items = db.query(Progress).filter(
        Progress.curriculum_id == curriculum_id
    ).all()
    
    # Calculate statistics
    total_topics = sum(
        len(phase["topics"]) 
        for phase in curriculum.curriculum_data.get("phases", [])
    )
    
    completed_topics = sum(1 for p in progress_items if p.completed)
    completion_percentage = (completed_topics / total_topics * 100) if total_topics > 0 else 0
    
    # Group by phase
    phase_progress = {}
    for phase in curriculum.curriculum_data.get("phases", []):
        phase_num = phase["phase_number"]
        phase_topics = len(phase["topics"])
        phase_completed = sum(
            1 for p in progress_items 
            if p.phase_number == phase_num and p.completed
        )
        phase_progress[phase_num] = {
            "total": phase_topics,
            "completed": phase_completed,
            "percentage": (phase_completed / phase_topics * 100) if phase_topics > 0 else 0
        }
    
    return {
        "total_topics": total_topics,
        "completed_topics": completed_topics,
        "completion_percentage": round(completion_percentage, 1),
        "phase_progress": phase_progress
    }
