import json
import re
from typing import Dict, Any, List
import google.generativeai as genai
from app.config import settings
from app.models.profile import ProfileResponse
from app.models.curriculum import CurriculumData


class AIService:
    """Service for AI-powered curriculum generation and refinement using Google Gemini"""
    
    def __init__(self):
        genai.configure(api_key=settings.google_api_key)
        self.model = genai.GenerativeModel('gemini-flash-latest')
    
    def generate_curriculum(self, profile: ProfileResponse) -> CurriculumData:
        """Generate a personalized learning curriculum from user profile"""
        
        prompt = self._build_generation_prompt(profile)
        
        try:
            print(f"Generating curriculum for: {profile.learning_goal}")
            
            # Use JSON mode for reliable output
            generation_config = {"response_mime_type": "application/json"}
            
            response = self.model.generate_content(
                prompt,
                generation_config=generation_config
            )
            
            # Extract text content from response
            content = response.text
            print("Raw AI Response received:")
            print(content[:200] + "..." if len(content) > 200 else content)
            
            # Parse JSON from response
            try:
                curriculum_dict = json.loads(content)
            except json.JSONDecodeError:
                # Fallback to extraction if JSON mode fails (unlikely)
                curriculum_dict = self._extract_json(content)
            
            # Validate and return as CurriculumData
            return CurriculumData(**curriculum_dict)
            
        except Exception as e:
            print(f"Error in generate_curriculum: {str(e)}")
            import traceback
            traceback.print_exc()
            raise Exception(f"Failed to generate curriculum: {str(e)}")
    
    def chat_refine(
        self, 
        curriculum: CurriculumData, 
        profile: ProfileResponse,
        chat_history: List[Dict[str, str]], 
        user_message: str
    ) -> tuple[str, CurriculumData | None]:
        """
        Handle chat-based curriculum refinement
        Returns: (assistant_response, updated_curriculum or None)
        """
        
        # Build conversation context
        full_prompt = self._build_chat_context(curriculum, profile, chat_history, user_message)
        
        try:
            response = self.model.generate_content(full_prompt)
            content = response.text
            
            # Check if response contains updated curriculum JSON
            try:
                curriculum_dict = self._extract_json(content)
                updated_curriculum = CurriculumData(**curriculum_dict)
                return content, updated_curriculum
            except:
                # No curriculum update, just a conversational response
                return content, None
                
        except Exception as e:
            raise Exception(f"Failed to process chat message: {str(e)}")
    
    def _build_generation_prompt(self, profile: ProfileResponse) -> str:
        """Build prompt for curriculum generation"""
        
        return f"""You are an expert educational curriculum designer. Create a personalized learning path based on:

Learning Goal: {profile.learning_goal}
Experience Level: {profile.experience_level}
Available Time: {profile.hours_per_week} hours/week
Learning Style: {profile.learning_style}
Constraints: {profile.constraints or "None specified"}

Generate a comprehensive, phase-wise learning curriculum with:
1. 3-5 phases that build progressively
2. Each phase should have 3-7 topics
3. Realistic time estimates based on available hours
4. Specific, high-quality resource recommendations (actual URLs when possible)
5. Clear prerequisites mapping
6. Milestones to track progress

Return the curriculum in JSON format matching this structure:
{{
  "learning_goal": "User's goal",
  "total_duration_weeks": 12,
  "phases": [
    {{
      "phase_number": 1,
      "title": "Foundations",
      "duration_weeks": 3,
      "description": "Build fundamental understanding...",
      "topics": [
        {{
          "title": "Topic name",
          "description": "What you'll learn",
          "estimated_hours": 8,
          "resources": [
            {{
              "type": "article|video|course|book|documentation",
              "title": "Resource name",
              "url": "https://...",
              "description": "Brief description"
            }}
          ],
          "prerequisites": ["List of prerequisite topics"]
        }}
      ]
    }}
  ],
  "milestones": ["List of key achievements by end of path"]
}}

Focus on practical, actionable learning with real resources. Be specific and realistic.
Return ONLY the JSON, no additional text before or after."""
    
    def _build_chat_context(
        self, 
        curriculum: CurriculumData, 
        profile: ProfileResponse,
        chat_history: List[Dict[str, str]], 
        user_message: str
    ) -> str:
        """Build complete context for chat API"""
        
        context = f"""You are an AI learning advisor helping a student refine their personalized curriculum.

Current Learning Path:
{curriculum.model_dump_json(indent=2)}

User Profile:
- Learning Goal: {profile.learning_goal}
- Experience Level: {profile.experience_level}
- Available Time: {profile.hours_per_week} hours/week
- Learning Style: {profile.learning_style}

Instructions:
- Answer questions about the curriculum
- Suggest modifications based on user requests
- Explain topic sequences and prerequisites
- When user requests changes, output the COMPLETE updated curriculum in JSON format
- Be encouraging and educational
- Provide specific, actionable advice

If you're updating the curriculum, return the complete JSON structure. Otherwise, just provide a conversational response.

"""
        
        # Add chat history
        if chat_history:
            context += "\nConversation History:\n"
            for msg in chat_history[-5:]:  # Last 5 messages for context
                role = "User" if msg["role"] == "user" else "Assistant"
                context += f"{role}: {msg['content']}\n"
        
        # Add current user message
        context += f"\nUser: {user_message}\n\nAssistant:"
        
        return context
    
    def _extract_json(self, text: str) -> Dict[str, Any]:
        """Extract JSON from text response"""
        
        # Try to find JSON in code blocks
        json_match = re.search(r'```(?:json)?\s*(\{.*?\})\s*```', text, re.DOTALL)
        if json_match:
            json_str = json_match.group(1)
        else:
            # Try to find raw JSON
            json_match = re.search(r'\{.*\}', text, re.DOTALL)
            if json_match:
                json_str = json_match.group(0)
            else:
                raise ValueError("No JSON found in response")
        
        return json.loads(json_str)


# Singleton instance
ai_service = AIService()
