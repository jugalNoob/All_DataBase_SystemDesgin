🌍 1. Redis Cluster Internals (Sharding + Slots)

Redis Cluster is used when one Redis node is not enough.

🧠 Core idea: Hash Slot System (not simple sharding)

Redis does NOT randomly shard keys. It uses:

16,384 hash slots

How it works:
key → CRC16(key) % 16384 → slot number → node

📦 Example:
user:1 → slot 42 → Node A
user:2 → slot 9000 → Node B
user:3 → slot 12000 → Node C

🧭 Architecture:
Client
  ↓
Redis Cluster Proxy (optional)
  ↓
Node A   Node B   Node C

⚡ Why slots?

Because:

Easy rebalancing
Easy failover
Minimal data movement during scaling