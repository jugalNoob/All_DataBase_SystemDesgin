Here’s a high-level architecture for a 10K+ users online tracking system using Node.js + Redis SET (very common interview system design 🚀)

🧠 Problem

We want to track:

Who is online
Handle 10,000+ concurrent users
Fast updates (connect / disconnect)
Real-time status for chat / social apps
🏗️ High-Level Architecture
            ┌──────────────┐
            │  Web / App   │
            │ (Users)      │
            └──────┬───────┘
                   │
        connect / disconnect / heartbeat
                   │
                   ▼
        ┌────────────────────┐
        │ Load Balancer      │
        │ (Nginx / AWS ALB)  │
        └────────┬───────────┘
                 │
     ┌───────────┼───────────────┐
     ▼                           ▼
┌────────────┐           ┌────────────┐
│ Node.js API │           │ Node.js API │   (Multiple instances)
│ Server 1    │           │ Server 2    │
└──────┬───────┘           └──────┬───────┘
       │                           │
       └───────────┬──────────────┘
                   │
                   ▼
           ┌────────────────┐
           │ Redis Cluster  │
           │ SET: online    │
           └────────────────┘
                   │
                   ▼
           ┌────────────────┐
           │ Optional DB    │
           │ (MongoDB/MySQL)│
           └────────────────┘
🔥 Core Idea

We use Redis SET:

online_users = { user1, user2, user3 }
⚙️ Flow Explanation
1. User connects

User opens app → API hit:

SADD online_users user123

✔ stored in Redis instantly

2. Heartbeat system (VERY IMPORTANT 🚀)

Every 10–30 seconds:

SADD online_users user123
EXPIRE user123 60

OR better approach:

👉 Use heartbeat key system

SET user:123:heartbeat "1" EX 60

If no heartbeat → user auto removed

3. User disconnects
SREM online_users user123
4. Get online users
SMEMBERS online_users
⚡ Why Redis works for 10K users?
✔ In-memory speed
O(1) add/remove/check
✔ Handles concurrency
Multiple Node.js servers can write safely
✔ Shared state
All servers see same online users
🔥 Scaling Strategy
1. Multiple Node.js servers
Load balancer distributes traffic
No single point of failure
2. Redis Cluster (important for interview)

If users grow to 100K+:

Redis Cluster splits data
Each node handles part of SET
3. Heartbeat cleanup system

If user crashes:

No logout call
So Redis must auto-clean
Solution:
TTL keys OR
background cleanup worker
🧠 Advanced Production Design (Real apps use this)

Instead of only SET:

🔹 Option 1: SET (simple)
SADD online_users user1
🔹 Option 2: Sorted Set (better)
ZADD online_users timestamp user1

✔ allows:

auto cleanup
last seen tracking
🔥 Real-world use cases
WhatsApp “online”
Instagram active users
Gaming lobbies
Chat apps
Live streaming viewers
🧠 Interview Answer (gold)

For 10K online users, we use Node.js with Redis SET to store active users. Each server updates Redis on connect/disconnect. Redis provides fast in-memory operations and shared state across multiple servers behind a load balancer. For reliability, we use heartbeat + TTL or sorted sets to handle stale users.