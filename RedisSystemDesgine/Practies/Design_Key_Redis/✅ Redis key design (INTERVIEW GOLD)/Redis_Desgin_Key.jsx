Perfect—this is where most candidates fail. A strong Redis key design is what separates average from senior-level system design 🚀

I’ll give you Instagram-level Redis key patterns, with real production thinking (scale + consistency + eviction).

🧠 1. Golden Rules of Redis Key Design

Before keys, remember:

✅ Principles
Keep keys short but meaningful
Use namespacing
Avoid large values (split data)
Use TTL smartly
Prefer SET / HASH / ZSET based on use case
🔥 2. Key Naming Convention (Standard)
<service>:<entity>:<identifier>:<extra>


Example:

feed:user:123
post:likes:987
user:profile:456

🚀 3. Core Instagram Redis Keys (IMPORTANT)
📱 3.1 User Feed Cache (MOST IMPORTANT)
feed:user:<userId>


👉 Type: Sorted Set (ZSET)
👉 Value:

postId → score = timestamp

Example:
feed:user:101
{
  post123 → 1710000000
  post456 → 1710000500
}

🔥 Why ZSET?
Sorted by time
Easy pagination
Fast top N posts
⚡ Feed Read Flow
ZREVRANGE feed:user:101 0 20


👉 Returns latest 20 posts in milliseconds

📸 3.2 Post Cache
post:<postId>


👉 Type: HASH

post:123
{
  userId: 101
  caption: "hello"
  mediaUrl: "s3-url"
}

❤️ 3.3 Likes System
post:likes:<postId>


👉 Type: SET

post:likes:123 = {user1, user2, user3}

🔥 Check if user liked:
SISMEMBER post:likes:123 user1

⚡ Like Count Optimization
post:likes:count:<postId>


👉 Type: STRING (counter)

💬 3.4 Comments Cache
post:comments:<postId>


👉 Type: LIST

LPUSH post:comments:123 comment1

🧑‍🤝‍🧑 3.5 Followers / Following
user:followers:<userId>
user:following:<userId>


👉 Type: SET

Example:
user:followers:101 = {201, 202, 203}

🔔 3.6 Notification Queue
notif:user:<userId>


👉 Type: LIST

LPUSH notif:user:101 "User X liked your post"

🔥 3.7 Idempotency Key (VERY IMPORTANT)
idempotency:<requestId>


👉 Type: STRING

idempotency:abc123 = response


👉 TTL: 5–10 minutes

📊 3.8 Trending Posts
trending:posts


👉 Type: ZSET

postId → score = engagement score

⚡ 4. TTL Strategy (INTERVIEW GOLD)
⏳ What should expire?


| Key         | TTL       |
| ----------- | --------- |
| feed:user   | 5–15 min  |
| post cache  | 30–60 min |
| idempotency | 5 min     |
| trending    | 1–5 min   |

❗ What should NOT expire?
Followers/following (critical data)
🧨 5. Scaling Problems + Solutions
🔥 Problem 1: Huge Feed (Millions of posts)

👉 Solution:

Trim feed
ZREMRANGEBYRANK feed:user:101 1000 -1


Keep only latest 1000 posts

🔥 Problem 2: Celebrity Users

👉 Problem:

10M followers → Redis explosion

👉 Solution:

Hybrid feed:
Cache only active users
Lazy load for others
🔥 Problem 3: Cache Stampede

👉 Solution:

Use locking:
lock:feed:user:101

OR stagger TTL
🔒 6. Advanced Redis Patterns (Senior Level)
🧠 A. Write-Through Cache
Write DB → Update Redis immediately

🧠 B. Write-Behind Cache (You mentioned earlier 👍)
Write Redis → Async DB update via Kafka

🧠 C. Cache Invalidation
New post → delete feed:user:<followers>


OR

👉 Better:

Update feed directly (fan-out)
🔥 7. Final Redis Architecture (Instagram Style)
Redis
 ├── feed:user:<id>        (ZSET)
 ├── post:<id>             (HASH)
 ├── post:likes:<id>       (SET)
 ├── user:followers:<id>   (SET)
 ├── notif:user:<id>       (LIST)
 ├── trending:posts        (ZSET)
 └── idempotency:<id>      (STRING)

🎯 8. Interview Killer Points (Say These)

If interviewer asks “Why Redis?”

Answer:
✔ Sub-millisecond reads
✔ Sorted feed (ZSET)
✔ Handles millions of requests
✔ Reduces DB load drastically

If they push deeper:

✔ ZSET for feed ranking
✔ TTL prevents stale data
✔ Cache trimming avoids memory issues
✔ Hybrid strategy for celebrities