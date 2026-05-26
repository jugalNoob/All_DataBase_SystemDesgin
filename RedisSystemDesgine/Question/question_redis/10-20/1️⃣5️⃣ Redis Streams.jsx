1️⃣5️⃣ Redis Streams

Better than Pub/Sub.

Supports:

Persistence
Consumer groups
Acknowledgements
Replay

Architecture:

Producer
   ↓
Redis Stream
   ↓
Consumer Group
   ↓
Multiple Workers