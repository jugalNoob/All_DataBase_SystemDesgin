🚀 30-DAY MINI DATABASE ENGINE ROADMAP (FAANG STYLE)

We will build:

🧠 “Mini MongoDB-like DB Engine in Node.js”

Features by end:

Key-Value storage
File persistence
Indexing (B-Tree / Hash)
Query engine
WAL (crash recovery)
Simple transactions
Basic replication simulation
🧠 OVERALL ARCHITECTURE YOU ARE BUILDING
Client API Layer
      ↓
Query Engine (find/insert/update)
      ↓
Indexing Layer (Hash + B-Tree)
      ↓
Storage Engine (Pages + Files)
      ↓
WAL (Write Ahead Log)
      ↓
Disk (JSON/BSON-like files)
