import psycopg2
import sys

print(f"Testing connection with: user='postgres', password='Shriya@123'")

try:
    conn = psycopg2.connect(
        dbname="learning_path",
        user="postgres",
        password="Shriya@123",
        host="localhost",
        port="5432"
    )
    print("SUCCESS: Connection successful!")
    conn.close()
except Exception as e:
    print(f"FAILURE: Connection failed.")
    print(f"Error: {e}")
