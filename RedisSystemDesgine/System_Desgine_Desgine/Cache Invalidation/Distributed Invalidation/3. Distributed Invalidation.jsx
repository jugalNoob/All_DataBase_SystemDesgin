3. Distributed Invalidation

Used when many servers have caches.

Example:

Node 1 Cache
Node 2 Cache
Node 3 Cache

User updates product.

MongoDB Updated

Need to clear cache everywhere.

Problem
Node 1 Deleted

Node 2 Still Old

Node 3 Still Old

Wrong data.

Solution

Use Pub/Sub.

Update Product
      │
      ▼
Publish Event
      │
      ▼
All Servers Delete Cache
Flow
Server A
   │
   ▼
Redis Pub/Sub
   │
   ▼
Server B

Server C

Server D

All invalidate cache.

Use Cases

✅ Microservices

✅ Multi-Server APIs

✅ Large Scale Systems