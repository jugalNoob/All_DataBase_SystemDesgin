This is a high-value system design topic—because Redis and MongoDB look similar from outside, but internally they are completely different kinds of machines.
Let’s break it like FAANG interview answer.

⚔️ Redis vs MongoDB — Internal Architecture Deep Comparison
We compare:


Storage engine


Data structures


Query execution


Memory model


Persistence


Scaling


Consistency



🧠 1. Core Identity Difference
🔴 Redis
Redis
👉 In-memory data structure server
Think:

“Fast RAM-based key-value engine”


🟢 MongoDB
MongoDB
👉 Disk-based document database
Think:

“Persistent JSON document storage engine”


⚙️ 2. Storage Engine Difference (MOST IMPORTANT)
🔴 Redis storage
RAM (primary storage)
+ optional disk snapshot

✔ Data lives in memory
✔ Disk is backup only

🟢 MongoDB storage
Disk (primary storage)
+ memory cache (WiredTiger cache)

✔ Data lives on disk
✔ RAM is performance layer

🧠 Simple analogy:


| System  | Think of it as               |
| ------- | ---------------------------- |
| Redis   | Whiteboard (fast, temporary) |
| MongoDB | Notebook (permanent storage) |


🧱 3. Internal Data Structures
🔴 Redis structures

Redis is a data structure server

Hash table (main store)
Skip list (sorted sets)
QuickList (lists)
IntSet (optimized small sets)

👉 Everything optimized for RAM speed

🟢 MongoDB structures

MongoDB uses:

BSON (binary JSON format)
B-tree indexes
WiredTiger storage engine

👉 Optimized for disk + indexing

📦 4. Data Model Difference
Redis
key → value


Examples:

user:1 → "Jugal"
cart:99 → [items]


👉 Simple KV + structures

MongoDB
database → collection → document


Example:

{
  "_id": 1,
  "name": "Jugal",
  "orders": [{ "id": 1 }]
}


👉 Rich nested documents

⚡ 5. Query Execution Engine
🔴 Redis
No query planner
No joins
Direct key lookup

Flow:

command → hash table → value


Time complexity:

O(1) mostly

🟢 MongoDB

Has full query engine:

Query planner
Index selection
Aggregation pipeline
Join-like operations ($lookup)

Flow:

query → optimizer → index → disk fetch → result

💾 6. Persistence Model
🔴 Redis persistence

Two modes:

1. RDB snapshot
periodic memory snapshot
2. AOF log
append every write

👉 Optional persistence

🟢 MongoDB persistence

Always persistent:

Writes go to journal first
Then to WiredTiger storage engine
Uses checkpointing

👉 Fully durable database

🚀 7. Performance Model
Redis

✔ Microsecond latency
✔ 100k–1M ops/sec
✔ Memory speed

MongoDB

✔ Millisecond latency
✔ Disk + cache optimized
✔ Good for complex queries

🔁 8. Concurrency Model
Redis
Single-threaded execution
Event loop (no locks)
Extremely fast
MongoDB
Multi-threaded
Locking + MVCC (WiredTiger)
Parallel query execution
🌍 9. Scaling Model
Redis scaling
Cluster + hash slots (16384)
Sharding by key
In-memory replicas
MongoDB scaling
Sharding (range/hash/zone)
Replica sets
Distributed query routing
🔐 10. Consistency Model
Redis
Eventual consistency (replication)
No strong ACID across cluster
MongoDB
Strong consistency (single replica set)
Configurable read/write concerns
🧠 11. When each wins
🔴 Use Redis when:

✔ caching
✔ session storage
✔ real-time leaderboards
✔ rate limiting
✔ pub/sub messaging

🟢 Use MongoDB when:

✔ user data storage
✔ product catalogs
✔ complex queries
✔ analytics + aggregation
✔ permanent storage

🔥 12. Architecture mindset (FAANG answer)
Redis:
Fast in-memory distributed cache engine

MongoDB:
Persistent distributed document database

🧠 13. Real system design combo (IMPORTANT)

In real companies:

Client
  ↓
Redis (cache layer)
  ↓ (cache miss)
MongoDB (source of truth)


This is called:

👉 Cache-aside architecture

🚀 Final Summary
Feature	Redis	MongoDB


| Feature   | Redis                       | MongoDB        |
| --------- | --------------------------- | -------------- |
| Storage   | RAM                         | Disk           |
| Speed     | Extremely fast              | Moderate       |
| Structure | Key-value + data structures | JSON documents |
| Query     | Simple                      | Complex        |
| Scaling   | Cluster slots               | Sharding       |
| Use case  | Cache                       | Primary DB     |


