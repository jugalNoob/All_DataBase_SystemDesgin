🧠 6. FAANG System Design (MongoDB-centered)
Example: Instagram Feed System
Architecture:
Client
  ↓
API Gateway
  ↓
Cache (Redis)
  ↓
MongoDB (Sharded)
  ↓
Kafka (events)

Flow:
Post creation:
User posts → MongoDB write
          → Kafka event
          → Feed service updates

Read:
Client → Redis cache
       → MongoDB fallback

Sharding strategy:
user_id based shard key
geographic partitioning possible