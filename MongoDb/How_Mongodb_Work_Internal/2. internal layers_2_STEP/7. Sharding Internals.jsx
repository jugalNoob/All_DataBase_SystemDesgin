🧠 7. Sharding Internals (Scaling system)
Architecture:
Client
  ↓
Mongos (Router)
  ↓
Shard 1 | Shard 2 | Shard 3

How data is split:

Based on:

👉 Shard Key

Example:

user_id hash → shard assignment

Internal routing:
Query hits mongos
Mongos checks metadata
Routes to correct shard
Merges results