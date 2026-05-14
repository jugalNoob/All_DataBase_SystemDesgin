Great question — Instagram is a slightly different beast than Twitter (more media, heavy reads, reels, likes) 🚀
Let’s design an Instagram cache system step-by-step, clean and interview-ready 👇

📸 Instagram Cache System Design (Step-by-Step)
🔹 1️⃣ Core Features

Home Feed (most important)

Post photo/video

Like / Comment

Stories / Reels

👉 Read-heavy system (very important insight)

🧩 2️⃣ High-Level Architecture
Client (App)
     │
     ▼
API Gateway
     │
     ▼
Node.js Service (Cluster)
     │
     ├───────────────┐
     ▼               ▼
L1 Cache         L2 Cache
(NodeCache)      (Redis)
     │               │
     ▼               ▼
    Kafka  ◄────── Producer
     │
     ▼
Feed Workers (Consumers)
     │
     ▼
DB (Cassandra / MongoDB)
     │
     ▼
CDN (Images/Videos)

🔄 3️⃣ WRITE FLOW (Post Photo/Video)

👉 User uploads post:

Step-by-step:

1️⃣ Upload media → stored in CDN
2️⃣ Save post metadata → DB
3️⃣ Send event → Kafka
4️⃣ Workers process feed

🔥 Feed Update Strategy

👉 Instagram uses Hybrid (Fan-out + Fan-in)

🟢 Normal Users

✔ Fan-out on write

Push post to followers’ feed cache

🔴 Celebrities

✔ Fan-in on read

Don’t push to millions

Generate feed dynamically

🔵 4️⃣ READ FLOW (Home Feed)

👉 Most critical path 🚀

Step-by-step:
1️⃣ Check L1 Cache (NodeCache)

Fastest

If hit → return

2️⃣ Check Redis (L2)

If hit → update L1 → return

3️⃣ Cache Miss → Lock

Use Redis Lock (SET NX EX)

Only 1 request fetches DB

4️⃣ Fetch from DB

Get posts from followings

5️⃣ Store in Cache

Redis (ZSET timeline)

NodeCache

🔐 5️⃣ Feed Schema (Same as Twitter but richer)
feed:{userId} → ZSET (postId, timestamp)
post:{postId} → JSON (caption, likes, mediaUrl)

Example:
ZADD feed:101 1710000200 post_1
ZADD feed:101 1710000300 post_2

⚡ 6️⃣ Important Caching Strategies
🔹 Multi-Level Cache

NodeCache → ultra fast

Redis → shared

🔹 Jitter TTL (Avoid Avalanche)
ttl = 300 + Math.random() * 100

🔹 Cache Null (Penetration)

If no feed → cache empty

🔹 Lock + Retry (Breakdown)

Prevent DB overload

🔥 7️⃣ Handling Likes (Hot Data)

👉 Likes are high frequency

❌ Bad

Update DB every time

✅ Good

Store in Redis counter

INCR likes:postId


Sync to DB later (async)

🎥 8️⃣ Media Optimization

👉 Images/videos NOT stored in Redis

✔ Stored in CDN
✔ Cache only metadata

⚠️ 9️⃣ Edge Cases (Interview Gold)
❌ Cache Breakdown

Use lock

❌ Cache Avalanche

Use jitter

❌ Celebrity Problem

Hybrid feed

❌ Hot keys (viral post)

Use Redis cluster

🚀 🔟 Scaling Strategy

Node.js → Cluster + Load Balancer

Redis → Cluster

Kafka → Partition by userId

DB → Sharding

CDN → global

🔥 Perfect Interview Answer

👉 Say this:

“I would design Instagram feed using a hybrid fan-out model with multi-level caching (NodeCache + Redis). Feed data is stored in Redis sorted sets, media is served via CDN, and Kafka is used for async feed updates. I’d handle hot keys with distributed locks and prevent cache issues using jitter and retry strategies.”

🧠 Pro-Level Insight

👉 Instagram focuses more on:

Media delivery (CDN)

Feed ranking (ML, not just time)

Caching only metadata

🎯 Final Summary

👉 Instagram =

Hybrid feed model

Heavy caching

Async processing

CDN for media

If you want next level 🚀

I can give: