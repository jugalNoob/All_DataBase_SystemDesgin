🧱 2. Storage Engine (VERY IMPORTANT)

MongoDB stores data using WiredTiger engine (default).

How data is stored:
📦 Document → BSON format

MongoDB stores JSON-like data as:

👉 BSON (Binary JSON)

Why?

Faster parsing
Efficient memory usage
Supports indexing
🧠 Internal structure:
Collection
   ↓
B-Tree Indexes + Data Pages
   ↓
WiredTiger Storage Engine
   ↓
Disk (compressed files)

⚡ Key concepts:
✔ Page-based storage
Data stored in fixed-size pages
Usually 4KB–32KB
✔ Compression
Snappy / Zlib compression
Saves disk + improves IO
✔ Write-ahead logging (journal)
Before writing data → log first
Ensures crash recovery