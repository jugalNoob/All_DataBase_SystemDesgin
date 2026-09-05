Another Real-Life Example: Unique Visitors

User visits website:

await redis.sAdd(
    "today_visitors",
    userId
);

Visits:

101
102
101
103
102

Redis stores:

101
102
103

Count:

const visitors = await redis.sCard(
    "today_visitors"
);

Output:

3 Unique Visitors
Architecture
User Login
    │
    ▼
Node.js API
    │
    ▼
Redis SADD
    │
    ▼
online_users Set
    │
    ├── user1
    ├── user2
    └── user3

Check Online Status
    │
    ▼
SISMEMBER

Get All Users
    │
    ▼
SMEMBERS