🧠 Redis System Design – 15 Architect Bullets
1️⃣ Redis is a Performance Layer, Not Source of Truth

→ DB guarantees durability, Redis guarantees speed.

2️⃣ Always Use Cache-Aside Pattern by Default

→ Read from cache → Miss → Fetch DB → Set cache → Return.

3️⃣ Add TTL + Jitter

→ Prevent cache avalanche caused by synchronized expiration.

4️⃣ Prevent Cache Stampede

→ Use mutex / distributed lock (Redlock) or SWR.

5️⃣ Handle Cache Penetration

→ Cache null values or use Bloom filter to stop repeated DB hits for non-existent keys.

6️⃣ Design for Cache Invalidation First

→ On DB write → delete or update Redis key → optionally publish invalidation event via Apache Kafka.

7️⃣ Use Redis Cluster for Horizontal Scaling

→ 16384 hash slots → automatic sharding → master + replica failover.

8️⃣ Watch Hot Key Problem

→ High-traffic single key can overload one shard → use key spreading or replication.

9️⃣ Choose Correct Eviction Policy

→ LRU for general use, LFU for skewed traffic, avoid random eviction in production.

🔟 Use Redis Data Structures Smartly

→

String → cache objects

ZSET → leaderboard

INCR → counters

HASH → structured data

SET → uniqueness

1️⃣1️⃣ Implement Rate Limiting in Redis

→ Fixed window, sliding window (ZSET), or token bucket.

1️⃣2️⃣ Add Circuit Breaker for Redis Failures

→ If Redis latency spikes → fallback to DB + enable load shedding.

1️⃣3️⃣ Measure Cache Metrics

→ Track hit ratio, P95 latency, memory usage using Prometheus + Grafana.

1️⃣4️⃣ Plan for Multi-Instance Safety

→ Never assume single Node.js process → use distributed locks or atomic Lua scripts.

1️⃣5️⃣ Design Assuming Failure

→

Redis node crash

Network partition

Full memory

Kafka delay

DB slowdown

System must degrade gracefully.

🏆 If You Say These 15 Points Smoothly

Interviewer will think:

“This candidate understands distributed caching deeply.”

This is not junior knowledge.
This is SDE-2 / Senior Backend mindset.