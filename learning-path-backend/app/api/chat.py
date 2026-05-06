from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID
from app.database import get_db
from app.models.chat import ChatMessageCreate, ChatMessageResponse, ChatHistoryResponse
from app.services.chat_service import chat_service

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("/message", response_model=dict)
def send_message(
    message: ChatMessageCreate,
    db: Session = Depends(get_db)
):
    """Send a chat message and get AI response"""
    try:
        assistant_msg, updated_curriculum = chat_service.send_message(
            db,
            message.curriculum_id,
            message.content
        )
        
        return {
            "message": ChatMessageResponse.model_validate(assistant_msg),
            "curriculum_updated": updated_curriculum is not None
        }
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to process message: {str(e)}")


@router.get("/history/{curriculum_id}", response_model=ChatHistoryResponse)
def get_chat_history(curriculum_id: UUID, db: Session = Depends(get_db)):
    """Get chat history for a curriculum"""
    try:
        messages = chat_service.get_chat_history(db, curriculum_id)
        return ChatHistoryResponse(messages=messages)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
