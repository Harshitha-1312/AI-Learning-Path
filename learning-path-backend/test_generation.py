import sys
import os
from app.services.ai_service import ai_service
from app.models.profile import ProfileResponse
from app.models.curriculum import CurriculumData
import asyncio

import uuid
from datetime import datetime

# Mock profile data
mock_profile = ProfileResponse(
    id=uuid.uuid4(),
    learning_goal="Learn Python for Data Science",
    experience_level="Beginner",
    hours_per_week=10,
    learning_style="Hands-on practice",
    constraints="None",
    created_at=datetime.now(),
    updated_at=datetime.now()
)

def test_generation():
    print("----------------------------------------------------------------")
    print("Testing AI Curriculum Generation...")
    print("----------------------------------------------------------------")
    print(f"Goal: {mock_profile.learning_goal}")
    print("Sending request to Google Gemini...")
    
    try:
        curriculum = ai_service.generate_curriculum(mock_profile)
        print("\nSUCCESS! Curriculum generated successfully.")
        print("----------------------------------------------------------------")
        print(f"Goal: {curriculum.learning_goal}")
        print(f"Phases: {len(curriculum.phases)}")
        print(f"Duration: {curriculum.total_duration_weeks} weeks")
        print("----------------------------------------------------------------")
        return True
    except Exception as e:
        print("\nFAILURE: Generation failed.")
        print(f"Error: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    # Ensure we can import app
    sys.path.append(os.getcwd())
    
    success = test_generation()
    if success:
        print("\nBackend AI Service is WORKING correctly.")
        print("If the frontend is still failing, it is likely a Network/CORS issue.")
    else:
        print("\nBackend AI Service is FAILING.")
        print("Please check your API Key and internet connection.")
