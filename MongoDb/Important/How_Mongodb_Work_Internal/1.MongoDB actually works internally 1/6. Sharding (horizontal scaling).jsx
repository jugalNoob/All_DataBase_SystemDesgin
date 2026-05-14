🚀 6. Sharding (horizontal scaling)

Used for big systems (Instagram, Netflix scale)

Architecture:
Client
  ↓
Query Router (mongos)
  ↓
Shard 1 | Shard 2 | Shard 3

How data is split:

👉 Based on Shard Key

Example:

user_id hash → shard distribution

Types:
Range-based sharding
Hash-based sharding
Zone-based sharding