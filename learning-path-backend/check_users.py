import sqlite3

conn = sqlite3.connect('learning_path.db')
cur = conn.cursor()

# Show all tables
cur.execute("SELECT name FROM sqlite_master WHERE type='table'")
tables = [r[0] for r in cur.fetchall()]
print("Tables in database:", tables)

# Show users
print("\n--- USERS TABLE ---")
try:
    cur.execute("SELECT id, name, email, created_at FROM users")
    rows = cur.fetchall()
    print(f"Total registered users: {len(rows)}")
    for r in rows:
        print(f"\n  ID:      {r[0]}")
        print(f"  Name:    {r[1]}")
        print(f"  Email:   {r[2]}")
        print(f"  Created: {r[3]}")
except Exception as e:
    print(f"Error reading users table: {e}")
    print("The users table may not exist yet — start the backend first to create it.")

conn.close()
