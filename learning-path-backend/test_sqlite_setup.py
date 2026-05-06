"""Test SQLite database connection and initialization"""
import os
import sys

# Add parent directory to path
sys.path.insert(0, os.path.dirname(__file__))

from app.database import engine, init_db, Base
from sqlalchemy import inspect

print("=" * 60)
print("TESTING SQLITE DATABASE CONNECTION")
print("=" * 60)

try:
    print("\n1. Checking database URL...")
    from app.config import settings
    print(f"   Database URL: {settings.database_url}")
    
    print("\n2. Creating database engine...")
    print(f"   Engine: {engine}")
    
    print("\n3. Initializing database tables...")
    init_db()
    
    print("\n4. Verifying tables were created...")
    inspector = inspect(engine)
    tables = inspector.get_table_names()
    
    print(f"   Tables found: {tables}")
    
    if tables:
        print("\n5. Inspecting table schemas...")
        for table in tables:
            columns = inspector.get_columns(table)
            print(f"\n   Table: {table}")
            for col in columns:
                print(f"      - {col['name']}: {col['type']}")
    
    print("\n" + "=" * 60)
    print("✓ SUCCESS: SQLite database is properly configured!")
    print("=" * 60)
    print(f"\nDatabase file location: {os.path.abspath('learning_path.db')}")
    print("Database is ready for use.\n")
    
except Exception as e:
    print("\n" + "=" * 60)
    print("✗ FAILURE: Database initialization failed!")
    print("=" * 60)
    print(f"\nError: {str(e)}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
