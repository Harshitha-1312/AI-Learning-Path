import google.generativeai as genai
import os
from dotenv import load_dotenv
import sys

# Add current dir to sys.path to ensure we can find .env if needed
sys.path.append(os.getcwd())

load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    # Try reading from app/config.py or direct input if env fails
    print("Warning: GOOGLE_API_KEY not found in environment variables.")
    # For debugging, we rely on the .env file being present in the current directory

try:
    genai.configure(api_key=api_key)
    print(f"google-generativeai version: {genai.__version__}")
except Exception as e:
    print(f"Error configuring genai: {e}")

print("\nAvailable Generative Models:")
print("----------------------------")
try:
    found = False
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
            found = True
    if not found:
        print("No models found referencing 'generateContent'.")
except Exception as e:
    print(f"Error listing models: {e}")
    print("\nPossible causes:")
    print("1. Invalid API Key")
    print("2. API not enabled in Google Cloud Console")
    print("3. Network restrictions")
