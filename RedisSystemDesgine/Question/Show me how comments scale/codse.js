Good — comments are much harder than likes because they’re not just counters.
They are content + ordering + fanout + notifications.

I’ll show you how comments scale in Instagram-like systems step-by-step, simple → deep.

🧠 🔥 Why Comments Are Hard

Likes = just a number ✅
Comments =

Text content 📝
Order (latest / top) 🔢
Replies (threads) 🧵
Millions of writes ⚡
Reads must be fast 👀
🚀 Step 1: Basic Flow (Start Simple)
User → API → Database


👉 Works for small scale
❌ Fails for millions (DB overload)

⚡ Step 2: Add Cache (First Upgrade)
User → API → Redis → Database


👉 Redis used for:

recent comments
comment count
🧠 Step 3: Write Path (Posting a Comment)
Step-by-step:
User posts comment
API receives request
✅ Store in DB (source of truth)
{
  commentId: 5001,
  postId: 101,
  userId: 10,
  text: "Nice post!",
  timestamp: 1710000000
}

⚡ Update Redis (fast access)
LPUSH post:comments:101 commentId


👉 Add to top (latest first)

⚡ Increment count
INCR post:comments:count:101


👉 This makes UI fast instantly

🔄 Step 4: Read Path (Viewing Comments)

When user opens post:

✅ First check Redis
LRANGE post:comments:101 0 20


👉 Get latest 20 comments

If not in cache:
DB → Redis → User


👉 This is:

Read-through caching

🧵 Step 5: Handling Replies (Threads)

Comments can have replies:

DB design:
commentId
parentCommentId (null for main)

Redis:
comment:replies:5001 → [reply1, reply2]


👉 This builds threaded conversations

📈 Step 6: Scaling Writes (Very Important)

Millions of comments = heavy writes

❌ Problem:

Too many DB writes

✅ Solution: Queue (Async)
API → Kafka → Worker → DB


👉 API:

writes to Redis
sends event to queue

Worker:

saves to DB

👉 This handles spikes

🔥 Step 7: Ordering (Important)

Users want:

Latest comments
Top comments
✅ Latest → LIST
LPUSH post:comments:101

✅ Top comments → ZSET
ZADD post:comments:top:101 score commentId


👉 score = likes on comment

🧨 Step 8: Hot Post Problem (Viral Post 🔥)

Millions of comments on one post

❌ Problem:

Single Redis key overloaded

✅ Solution: Sharding
post:comments:101:1
post:comments:101:2
post:comments:101:3


👉 Split comments across shards

🔔 Step 9: Notifications

When comment added:

API → Queue → Notification Service


👉 Send:

push notification
in-app notification
🧠 Step 10: Final Architecture
User
 ↓
API Server
 ↓
Redis (recent comments + count)
 ↓
Kafka (queue)
 ↓
Worker
 ↓
Database
 ↓
Notification Service

🔥 Interview Killer Lines

Use these:

👉 “Comments are stored in DB but cached in Redis for fast reads.”

👉 “We use LIST for latest comments and ZSET for ranking.”

👉 “We handle spikes using async processing via queue.”

👉 “Hot posts are handled using sharding.”

⚡ Simple Summary

👉 Write → Redis + Queue
👉 Store → DB
👉 Read → Redis
👉 Scale → Sharding + Queue

🚀 Real Insight

Comments scale because:

❌ Not everything is real-time DB write
✅ Use cache + async + partitioning

🔥 If you want next