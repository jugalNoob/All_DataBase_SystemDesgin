🧠 1. Storage Engine Internals (WiredTiger Deep Dive)

MongoDB default engine = WiredTiger

📦 How data is physically stored

MongoDB does NOT store JSON.

It stores:

👉 BSON → Pages → Files

Internal structure:

Collection
  ↓
BSON Documents
  ↓
B-Tree Index + Data Pages
  ↓
WiredTiger Cache (RAM)
  ↓
Disk Files (.wt files)

🧱 Page System (VERY IMPORTANT)


Data is stored in pages (4KB–32KB)

Each page contains:

multiple documents OR index nodes


⚡ Key idea:

👉 MongoDB does NOT read whole collection
👉 It reads only required pages

🧠 Why this matters:
Fast random access
Better cache efficiency
Used in all modern databases (Postgres, MySQL InnoDB also similar)