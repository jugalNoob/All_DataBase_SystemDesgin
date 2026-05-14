🐦 Twitter Cache System Design (Timeline Focus)
🔹 Core Features

Post Tweet

Get Home Timeline (very frequent reads)

Like / Retweet

Millions of users, heavy traffic

🧩 High-Level Architecture
Client (Mobile/Web)
        │
        ▼
   API Gateway
        │
        ▼
 Node.js Service (Cluster)
        │
        ├───────────────┐
        ▼               ▼
 L1 Cache           L2 Cache
 (NodeCache)        (Redis)
        │               │
        ▼               ▼
      Kafka  ◄──────── Producer
        │
        ▼
 Timeline Workers (Consumers)
        │
        ▼
     MongoDB / Cassandra

🔄 1️⃣ WRITE FLOW (Post Tweet)

👉 When user posts a tweet:

User → API → DB → Kafka → Fan-out → Cache

Steps:

Store tweet in DB

Send event to Kafka

Consumers update followers’ timeline cache in Redis

🧠 Two Approaches
🔥 Fan-out on Write (Twitter uses this)

👉 Push tweet to followers’ cache immediately

✔ Fast reads
❌ Heavy write cost

⚡ Fan-out on Read

👉 Generate timeline when user opens app

✔ Less write cost
❌ Slow reads

👉 Twitter uses Hybrid

🔵 2️⃣ READ FLOW (Timeline)
User → NodeCache → Redis → DB

Step-by-Step

1️⃣ Check NodeCache (L1)
2️⃣ Miss → check Redis (L2)
3️⃣ Miss → acquire Redis Lock
4️⃣ Fetch from DB
5️⃣ Update Redis + NodeCache

🔐 Hot Key Protection (VERY IMPORTANT)

👉 Timeline is a hot key

Use:

Redis Lock (SET NX EX)

Retry + jitter

⚡ Cache Strategy
1️⃣ Multi-Level Cache

NodeCache → super fast

Redis → shared cache

2️⃣ Jitter TTL
ttl = 60 + Math.random() * 30

3️⃣ Cache Only Hot Users

Celebrities → cached heavily

Normal users → lazy load

🔥 Handling 10M Followers (Celebrity Problem)

👉 Big challenge!

❌ Problem:

One tweet → 10M cache writes 💥

✅ Solution: Hybrid Model

Normal users → fan-out on write

Celebrities → fan-out on read

🧠 Storage Design

Tweets → stored in DB

Timeline → stored in Redis (sorted list)

ZADD timeline:userId timestamp tweetId

⚠️ Edge Cases (Interview Gold)
1️⃣ Cache Breakdown

Use lock

2️⃣ Cache Avalanche

Use jitter

3️⃣ Cache Penetration

Cache null

4️⃣ Thundering Herd

Retry + backoff

🚀 Scaling Strategy

Node.js → Cluster / Load Balancer

Redis → Cluster

Kafka → Partition by userId

DB → Sharding

🔥 Perfect Interview Answer

👉 Say this:

“I would design Twitter timeline using a hybrid fan-out model, with multi-level caching (NodeCache + Redis), Kafka for async processing, and Redis sorted sets for timelines. I’d handle hot keys using distributed locks and prevent cache issues using jitter, retries, and null caching.”

🧠 Pro-Level Add-ons

Use CDN for media

Use Bloom filter for invalid users

Use rate limiting

🎯 Final Insight

👉 Twitter design is about:

Fast reads ⚡

Smart caching 🧠

Async processing 🚀