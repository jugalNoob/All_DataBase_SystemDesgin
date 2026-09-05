| #  | Topic to add                                          | 1–2 line explanation                                                                                                                   |
| -- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1  | **Cache-Aside Pattern**                               | Application checks cache first; on miss, it fetches DB data and puts it into cache. Most common caching pattern.                       |
| 2  | **Read-Through Cache**                                | Application asks the cache for data; the cache itself fetches from DB when the data is missing.                                        |
| 3  | **Refresh-Ahead**                                     | Cache refreshes popular data **before TTL expires**, preventing cache misses and latency spikes.                                       |
| 4  | **Cache Stampede**                                    | Many requests miss the same cache simultaneously and hit the DB. This is essentially the **Thundering Herd / cache stampede** problem. |
| 5  | **Hot Key Problem**                                   | One extremely popular key receives huge traffic and overloads one Redis node/key.                                                      |
| 6  | **Cache Consistency**                                 | Defines how cache and DB stay synchronized, especially after updates/deletes.                                                          |
| 7  | **Versioned Cache Keys**                              | Use keys such as `user:v2:123` so old cached data can be safely bypassed after schema/data changes.                                    |
| 8  | **Negative Caching**                                  | Cache "not found" results so repeated requests for nonexistent data don't repeatedly hit the DB.                                       |
| 9  | **Cache Eviction Policies**                           | Determines what Redis removes when memory is full: LRU, LFU, TTL, random, etc.                                                         |
| 10 | **Cache Sizing / Memory Management**                  | Decide how much data should be cached and how much memory Redis should use.                                                            |
| 11 | **Cache Key Design**                                  | Good key naming prevents collisions and makes invalidation, debugging, and management easier.                                          |
| 12 | **Cache Serialization**                               | Convert objects into JSON/MessagePack/etc. before storing them; affects memory and performance.                                        |
| 13 | **Cache Compression**                                 | Compress large cached values to reduce Redis memory usage and network bandwidth.                                                       |
| 14 | **Cache Sharding**                                    | Distribute cache data across multiple Redis nodes to increase capacity and throughput.                                                 |
| 15 | **Hot Key Replication**                               | Replicate extremely popular data across multiple cache nodes to distribute reads.                                                      |
| 16 | **Cache Admission**                                   | Decide whether an item is worth caching instead of caching every requested object.                                                     |
| 17 | **Probabilistic Early Expiration**                    | Some requests refresh a key slightly before expiry to reduce synchronized cache misses.                                                |
| 18 | **Cache Busting**                                     | Change the cache key/version when data changes so old cached data is automatically ignored.                                            |
| 19 | **Cache Observability**                               | Monitor hit rate, miss rate, latency, memory, evictions, hot keys, and errors.                                                         |
| 20 | **Cache Security**                                    | Protect cached data using authentication, authorization, encryption, and careful key/value design.                                     |
| 21 | **Cache Partitioning**                                | Separate cache namespaces/data types so one workload doesn't interfere with another.                                                   |
| 22 | **Local/Client-Side Cache**                           | Store frequently used data inside the application/client to avoid even a Redis network call.                                           |
| 23 | **Cache Stampede Prevention with Request Coalescing** | Multiple identical requests share one in-progress DB operation instead of creating many DB queries.                                    |
| 24 | **Cache Dependency / Tag Invalidation**               | Associate related keys with a tag so many dependent cache entries can be invalidated together.                                         |





Topic / Pattern,1-2 Line Core Summary
4-Layer Architecture,"Stacks caching layers across Client Browser, Edge/CDN/Nginx, Application (Node.js L1), and Distributed Cache (Redis L2) to minimize DB load."
Cache Prewarming & Warming,"Populates Redis ahead of heavy traffic spikes via startup scripts, scheduled cron jobs, or predictive algorithms to prevent cold-start DB crashes."
Cache Penetration,Occurs when requests query non-existent DB keys; mitigated by caching null results or using Bloom filters.
Cache Invalidation & Outbox,"Invalidates stale cache via TTL, event-driven pub/sub, or the Transactional Outbox Pattern to guarantee DB-cache consistency."
Cache Avalanche,Happens when many keys expire simultaneously; solved by adding random TTL Jitter to stagger expirations.
Cache Breakdown (Stampede),Sudden spike on a single expired hot key; prevented using Distributed Locks or In-Flight Deduplication.
Redis Counters & Rolling Window,"Atomic increment operations (INCR, ZSET) used for real-time metrics, analytics, and time-series rolling counters."
Distributed Lock & RedLock,Ensures only one service instance executes a critical section across distributed nodes using Redis key locks or multi-master RedLock.
HTTP Caching & ETags,"Leverages standard headers (Cache-Control, 304 Not Modified, strong/weak ETags) to save bandwidth and prevent redundant server re-renders."
Idempotency & Race Handling,"Tracks unique request tokens in Redis to prevent duplicate operations (e.g., payment double-charge) during retries."
In-Flight Deduplication,Coalesces multiple identical concurrent backend requests for the same key into a single execution (Singleflight pattern).
Jitter & Exponential Backoff,"Adds random variance (Uniform, Decorrelated, Gaussian) to retry intervals to prevent thundering herds on failing services."
L1/L2 Multi-Tier Caching,Combines fast process-memory caching (L1 Node.js node-cache) with distributed shared caching (L2 Redis) for sub-millisecond lookups.
Redis Resilience Patterns,"Implements Circuit Breakers, Retries, Failovers, and Graceful Fallbacks to keep the app operational if Redis goes down."
Redis Rate Limiting,"Restricts API client requests using Fixed Window, Sliding Window Log, or Token Bucket algorithms stored in Redis."
Stale-While-Revalidate (SWR),Instantly serves stale cached data while asynchronously triggering a background worker to fetch and cache fresh data.
Thundering Herd,"Occurs when hundreds of requests simultaneously query an uncached key; mitigated using locks, SWR, or singleflight deduplication."
Write-Around Strategy,Writes directly to the database without touching the cache; cache is populated only when a subsequent read miss occurs.
Write-Through Strategy,"Synchronously writes to both the cache and the database in tandem, ensuring zero cache-read staleness at the cost of write latency."
Write-Behind (Write-Back),Writes to Redis instantly and asynchronously flushes batched writes to the DB in the background for maximum write throughput.