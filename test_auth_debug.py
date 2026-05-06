import requests
import json

def test_registration():
    url = "http://localhost:8000/api/auth/register"
    payload = {
        "name": "Debug User",
        "email": "debug@example.com",
        "password": "password123"
    }
    
    try:
        print(f"Testing registration at {url}...")
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        try:
            print(f"Response Body: {json.dumps(response.json(), indent=2)}")
        except:
            print(f"Response Content (raw): {response.text}")
            
    except Exception as e:
        print(f"Error connecting to backend: {e}")

if __name__ == "__main__":
    test_registration()
