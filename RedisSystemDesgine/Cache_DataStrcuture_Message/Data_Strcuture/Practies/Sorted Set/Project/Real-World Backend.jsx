Real-World Backend Example
MongoDB
{
   _id: 1,
   username: "Jugal",
   totalPoints: 100
}
Redis Sorted Set
Key: leaderboard

Jugal → 100
Amit  → 200
Rahul → 150

Flow:

User Wins Match
      │
      ▼
Node.js API
      │
      ▼
MongoDB Update
      │
      ▼
Redis ZINCRBY
      │
      ▼
Leaderboard Updated
Advanced Chat Application Example

Store most active users:

await redis.zIncrBy(
  "active_users",
  1,
  userId
);

Every message:

User sends message
      │
      ▼
Kafka Producer
      │
      ▼
Consumer
      │
      ├── Save MongoDB
      │
      └── ZINCRBY active_users

Get Top 10 Active Users:

await redis.zRange(
  "active_users",
  0,
  9,
  {
    REV: true
  }
);