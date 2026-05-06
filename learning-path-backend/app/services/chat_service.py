from sqlalchemy.orm import Session
from uuid import UUID
from typing import List, Dict
from app.schemas.chat import ChatMessage
from app.schemas.curriculum import Curriculum
from app.schemas.profile import Profile
from app.models.curriculum import CurriculumData
from app.services.ai_service import ai_service
from app.services.curriculum_generator import curriculum_generator


class ChatService:
    """Service for chat-based curriculum refinement"""
    
    def send_message(
        self, 
        db: Session, 
        curriculum_id: UUID, 
        user_message: str
    ) -> tuple[ChatMessage, CurriculumData | None]:
        """
        Process user message and get AI response
        Returns: (assistant_message, updated_curriculum or None)
        """
        
        # Get curriculum and profile
        curriculum = curriculum_generator.get_curriculum(db, curriculum_id)
        profile = db.query(Profile).filter(Profile.id == curriculum.profile_id).first()
        
        # Get chat history
        chat_history = self.get_chat_history(db, curriculum_id)
        history_dicts = [
            {"role": msg.role, "content": msg.content} 
            for msg in chat_history
        ]
        
        # Save user message
        user_msg = ChatMessage(
            curriculum_id=curriculum_id,
            role="user",
            content=user_message
        )
        db.add(user_msg)
        db.commit()
        
        # Get AI response
        curriculum_data = CurriculumData(**curriculum.curriculum_data)
        response_text, updated_curriculum = ai_service.chat_refine(
            curriculum_data,
            profile,
            history_dicts,
            user_message
        )
        
        # Save assistant message
        assistant_msg = ChatMessage(
            curriculum_id=curriculum_id,
            role="assistant",
            content=response_text
        )
        db.add(assistant_msg)
        db.commit()
        db.refresh(assistant_msg)
        
        # Update curriculum if AI provided new version
        if updated_curriculum:
            curriculum_generator.update_curriculum(
                db, 
                curriculum_id, 
                updated_curriculum
            )
        
        return assistant_msg, updated_curriculum
    
    def get_chat_history(self, db: Session, curriculum_id: UUID) -> List[ChatMessage]:
        """Get all chat messages for a curriculum"""
        return db.query(ChatMessage)\
            .filter(ChatMessage.curriculum_id == curriculum_id)\
            .order_by(ChatMessage.timestamp)\
            .all()


# Singleton instance
chat_service = ChatService()
