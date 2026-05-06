"""
Test Backend Database Integration
Run this to verify everything is connected and working
"""
import sys
import os

# Add parent to path as a last resort
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def test_imports():
    """Test if all imports work"""
    print("\n1. Testing imports...")
    try:
        from app.config import settings
        print(f"   ✓ Config loaded: {settings.database_url}")
        
        from app.database import engine, init_db, Base
        print(f"   ✓ Database module loaded")
        
        from app.main import app
        print(f"   ✓ FastAPI app loaded")
        
        return True
    except Exception as e:
        print(f"   ✗ Import failed: {e}")
        return False


def test_database():
    """Test database connection and initialization"""
    print("\n2. Testing database connection...")
    try:
        from app.database import engine, init_db
        from sqlalchemy import inspect
        
        # Initialize
        init_db()
        print(f"   ✓ Database initialized")
        
        # Check tables
        inspector = inspect(engine)
        tables = inspector.get_table_names()
        
        print(f"   ✓ Tables created: {', '.join(tables)}")
        
        if not tables:
            print(f"   ✗ No tables found!")
            return False
            
        # Check for expected tables
        expected = ['profiles', 'curricula', 'chat_messages', 'progress']
        for table in expected:
            if table not in tables:
                print(f"   ✗ Missing table: {table}")
                return False
        
        print(f"   ✓ All required tables present")
        return True
        
    except Exception as e:
        print(f"   ✗ Database test failed: {e}")
        import traceback
        traceback.print_exc()
        return False


def test_models():
    """Test if models load correctly"""
    print("\n3. Testing database models...")
    try:
        from app.schemas.profile import Profile
        from app.schemas.curriculum import Curriculum
        from app.schemas.chat import ChatMessage
        from app.schemas.progress import Progress
        
        print(f"   ✓ Profile model loaded")
        print(f"   ✓ Curriculum model loaded")
        print(f"   ✓ ChatMessage model loaded")
        print(f"   ✓ Progress model loaded")
        
        return True
    except Exception as e:
        print(f"   ✗ Models test failed: {e}")
        return False


def test_routers():
    """Test if API routers load"""
    print("\n4. Testing API routers...")
    try:
        from app.api import profile, curriculum, chat, progress
        
        print(f"   ✓ Profile router loaded")
        print(f"   ✓ Curriculum router loaded")
        print(f"   ✓ Chat router loaded")
        print(f"   ✓ Progress router loaded")
        
        return True
    except Exception as e:
        print(f"   ✗ Routers test failed: {e}")
        return False


def test_services():
    """Test if services load"""
    print("\n5. Testing services...")
    try:
        from app.services.curriculum_generator import curriculum_generator
        from app.services.chat_service import chat_service
        from app.services.ai_service import AIService
        
        print(f"   ✓ Curriculum generator loaded")
        print(f"   ✓ Chat service loaded")
        print(f"   ✓ AI service loaded")
        
        return True
    except Exception as e:
        print(f"   ✗ Services test failed: {e}")
        return False


def main():
    print("=" * 60)
    print("LEARNING PATH GENERATOR - BACKEND TEST")
    print("=" * 60)
    
    results = []
    
    # Run tests
    results.append(("Imports", test_imports()))
    results.append(("Database", test_database()))
    results.append(("Models", test_models()))
    results.append(("Routers", test_routers()))
    results.append(("Services", test_services()))
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✓ PASS" if result else "✗ FAIL"
        print(f"{test_name:20s} {status}")
    
    print("\n" + "=" * 60)
    if passed == total:
        print(f"✓ ALL TESTS PASSED ({passed}/{total})")
        print("=" * 60)
        print("\nBackend is ready! Start server with:")
        print("  python -m uvicorn app.main:app --reload")
        print("\nAccess API at: http://localhost:8000")
        print("API Docs at:   http://localhost:8000/docs")
        return 0
    else:
        print(f"✗ SOME TESTS FAILED ({passed}/{total})")
        print("=" * 60)
        print("\nFix errors above and try again.")
        return 1


if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)
