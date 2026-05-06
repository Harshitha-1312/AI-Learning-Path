import sys
import os
from sqlalchemy import create_engine, inspect, text
from sqlalchemy.orm import sessionmaker

# Add current dir to path
sys.path.append(os.getcwd())

from app.database import Base, engine, SessionLocal
from app.schemas.profile import Profile
from app.schemas.curriculum import Curriculum
from app.schemas.chat import ChatMessage
from app.schemas.progress import Progress

def inspect_database():
    print("Inspecting Database...")
    print(f"Database URL: {engine.url}")
    
    db = SessionLocal()
    try:
        # Check Profiles
        profiles = db.query(Profile).all()
        print(f"\nTotal Profiles: {len(profiles)}")
        for p in profiles:
            print(f" - ID: {p.id}")
            print(f"   Goal: {p.learning_goal}")
            print(f"   Created: {p.created_at}")
            
        # Check Curricula
        curricula = db.query(Curriculum).all()
        print(f"\nTotal Curricula: {len(curricula)}")
        for c in curricula:
            print(f" - ID: {c.id}")
            print(f"   Profile ID: {c.profile_id}")
            
    except Exception as e:
        print(f"Error inspecting DB: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    inspect_database()
