3. Write Behind (Write Back)

Write cache first.

Database update happens later.

Flow
User
 │
 ▼
Redis
 │
 ▼
Queue
 │
 ▼
Database
Code Idea
await redis.set(
   "likes:101",
   500
);

// later worker writes
// MongoDB update
Real Example

Facebook Like Counter

Like
Like
Like
Like
Like

Instead of:

5000 DB Writes

Do:

Redis Count
 ↓
Every 10 seconds
 ↓
MongoDB
Advantages
Very Fast
High Throughput
Risk
Redis Crash
Data Loss

Need:

Kafka
BullMQ
Redis Streams