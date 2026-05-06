import requests
import json
import time

BASE_URL = "http://localhost:8000"

def test_api_flow():
    print(f"Testing API flow against {BASE_URL}...")
    
    # 1. Create Profile
    print("\n1. Creating Profile...")
    profile_data = {
        "learning_goal": "Learn HTTP Debugging with Python",
        "experience_level": "Intermediate",
        "hours_per_week": 5,
        "learning_style": "Hands-on practice",
        "constraints": "None"
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/api/profile", json=profile_data)
        print(f"   Status: {resp.status_code}")
        if resp.status_code != 201:
            print(f"   Failed: {resp.text}")
            return
            
        profile = resp.json()
        profile_id = profile["id"]
        print(f"   Success! Profile ID: {profile_id}")
        
    except Exception as e:
        print(f"   Connection Failed: {e}")
        return

    # 2. Generate Curriculum
    print(f"\n2. Generating Curriculum for ID: {profile_id}...")
    print("   (This uses the AI, so it might take 10-20 seconds. Please wait...)")
    
    start_time = time.time()
    try:
        # Provide the ID in the body as expected by the schema
        curriculum_req = {"profile_id": profile_id}
        resp = requests.post(f"{BASE_URL}/api/curriculum/generate", json=curriculum_req)
        
        duration = time.time() - start_time
        print(f"   Time taken: {duration:.2f} seconds")
        print(f"   Status: {resp.status_code}")
        
        if resp.status_code == 201:
            data = resp.json()
            print("   SUCCESS! Curriculum Generated.")
            print(f"   Phases: {len(data['curriculum_data']['phases'])}")
        else:
            print(f"   FAILED: {resp.text}")
            
    except Exception as e:
        print(f"   Request Failed: {e}")

if __name__ == "__main__":
    test_api_flow()
