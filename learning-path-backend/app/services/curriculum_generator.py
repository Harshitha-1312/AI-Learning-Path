from sqlalchemy.orm import Session
from uuid import UUID
from app.schemas.curriculum import Curriculum
from app.schemas.profile import Profile
from app.models.curriculum import CurriculumData
from app.services.ai_service import ai_service


class CurriculumGenerator:
    """Service for curriculum generation and management"""
    
    def create_curriculum(self, db: Session, profile_id: UUID) -> Curriculum:
        """Generate and save a new curriculum for a profile"""
        
        # Get profile (convert UUID to string for SQLite compatibility)
        profile = db.query(Profile).filter(Profile.id == str(profile_id)).first()
        if not profile:
            raise ValueError(f"Profile {profile_id} not found")
        
        # Generate curriculum using AI
        curriculum_data = ai_service.generate_curriculum(profile)
        
        # Create curriculum record
        curriculum = Curriculum(
            profile_id=str(profile_id),  # Convert to string for SQLite
            curriculum_data=curriculum_data.model_dump(),
            version=1
        )
        
        db.add(curriculum)
        db.commit()
        db.refresh(curriculum)
        
        return curriculum
    
    def get_curriculum(self, db: Session, curriculum_id: UUID) -> Curriculum:
        """Get curriculum by ID"""
        curriculum = db.query(Curriculum).filter(Curriculum.id == str(curriculum_id)).first()
        if not curriculum:
            raise ValueError(f"Curriculum {curriculum_id} not found")
        return curriculum
    
    def update_curriculum(
        self, 
        db: Session, 
        curriculum_id: UUID, 
        curriculum_data: CurriculumData
    ) -> Curriculum:
        """Update curriculum with new data"""
        
        curriculum = self.get_curriculum(db, curriculum_id)
        
        curriculum.curriculum_data = curriculum_data.model_dump()
        curriculum.version += 1
        
        db.commit()
        db.refresh(curriculum)
        
        return curriculum


# Singleton instance
curriculum_generator = CurriculumGenerator()
