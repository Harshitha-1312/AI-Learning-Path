from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID
from app.database import get_db
from app.models.curriculum import CurriculumCreate, CurriculumUpdate, CurriculumResponse
from app.services.curriculum_generator import curriculum_generator

router = APIRouter(prefix="/api/curriculum", tags=["curriculum"])


@router.post("/generate", response_model=CurriculumResponse, status_code=201)
def generate_curriculum(
    curriculum_create: CurriculumCreate, 
    db: Session = Depends(get_db)
):
    """Generate a new curriculum for a profile"""
    try:
        curriculum = curriculum_generator.create_curriculum(
            db, 
            curriculum_create.profile_id
        )
        return curriculum
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to generate curriculum: {str(e)}")


@router.get("/{curriculum_id}", response_model=CurriculumResponse)
def get_curriculum(curriculum_id: UUID, db: Session = Depends(get_db)):
    """Get curriculum by ID"""
    try:
        curriculum = curriculum_generator.get_curriculum(db, curriculum_id)
        return curriculum
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.put("/{curriculum_id}", response_model=CurriculumResponse)
def update_curriculum(
    curriculum_id: UUID,
    curriculum_update: CurriculumUpdate,
    db: Session = Depends(get_db)
):
    """Update curriculum"""
    try:
        curriculum = curriculum_generator.update_curriculum(
            db,
            curriculum_id,
            curriculum_update.curriculum_data
        )
        return curriculum
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
