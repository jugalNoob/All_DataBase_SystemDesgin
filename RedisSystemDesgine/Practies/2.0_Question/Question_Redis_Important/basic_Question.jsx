evel 1: Redis fundamentals
Q1. What is Redis?

Redis is an in-memory data store commonly used for caching, session storage, messaging, counters, and queues.

Q2. Why is Redis fast?
- It keeps frequently accessed data in memory.
- It supports efficient data structures.
- It avoids many disk-access costs for ordinary operations.
Q3. Is Redis a database?

Yes. Redis is a data store that can serve as a primary database for suitable workloads or as a cache alongside MongoDB or PostgreSQL.

Q4. What is the difference between Redis and MongoDB?
Redis	MongoDB
In-memory-first data store	Document database
Strings, hashes, lists, sets, streams	BSON documents and collections
Commonly used for caching	Commonly used for persistent application data
Supports persistence options	Designed for durable document storage
Q5. What is a Redis key?

A key identifies a value stored in Redis.
SET user:101 "Jugal"
GET user:101


Output: "Jugal"

Level 2: Redis data structures
Q6. What data types does Redis support?

Common types include:
- String
- Hash
- List
- Set
- Sorted Set
- Stream
- Bitmap
- HyperLogLog
- Geospatial indexes
Q7. What is the difference between a String and a Hash?
SET user:1 "Jugal"


A String stores one value.
HSET user:1 name "Jugal" age 22
HGET user:1 name


A Hash stores multiple fields under one key.

Q8. What is a Redis List?

A sequence of values that supports operations at either end.
LPUSH tasks "task1"
RPUSH tasks "task2"
LRANGE tasks 0 -1


Q9. What is a Redis Set?

An unordered collection of unique members.
SADD skills "Node.js" "Redis" "Node.js"
SMEMBERS skills


Node.js is stored only once.

Q10. What is a Sorted Set?

A collection of unique members, each associated with a score, useful for leaderboards and rankings.
ZADD leaderboard 100 "Jugal"
ZADD leaderboard 150 "Karan"
ZREVRANGE leaderboard 0 -1 WITHSCORES



Level 3: Redis caching
Q11. What is caching?

Caching keeps frequently requested data in a faster storage layer to reduce repeated database queries and improve response time.

Q12. What is a cache hit and cache miss?
- Cache hit: requested data is found in Redis.
- Cache miss: requested data is absent, so the application fetches it from another source.
Q13. What is TTL?

TTL means Time To Live. It determines how long a key should remain before expiring.
SET user:101 "Jugal" EX 60
TTL user:101


This key expires after 60 seconds.

Q14. What is cache-aside?

The application checks Redis first, fetches from the database on a miss, then caches the result.
Client request

Redis lookup

Hit → return cached dataMiss → query database → cache result → return result

Q15. What is a cache stampede?

Many requests simultaneously miss the same cache key and hit the database, potentially overloading it.

Common mitigations include request coalescing, locks, TTL jitter, and stale-while-revalidate.

Q16. What is cache invalidation?

Removing or updating cached data when the underlying data changes.
DEL user:101


The next request can reload fresh data from the database.

Level 4: Redis Pub/Sub, Streams, and queues
Q17. What is Redis Pub/Sub?

A messaging system where publishers send messages to channels and active subscribers receive them.
PUBLISH notifications "Hello"


A subscriber must already be subscribed to receive the live message.

Q18. Does Redis Pub/Sub store messages?

No. Pub/Sub provides at-most-once delivery and does not retain messages for offline subscribers to replay later.

Q19. What are Redis Streams?

An append-oriented data structure that stores entries under stream IDs and supports replay and consumer groups.
XADD orders * userId 101 status created
XRANGE orders - +


Q20. What is a consumer group?

A group of consumers that share the work of processing stream entries. Redis tracks delivered but unacknowledged entries in the group's Pending Entries List.

Q21. What is XACK?

It acknowledges that a consumer has processed a stream entry.
XACK orders order-workers 1760000000000-0


The ID must be an actual entry delivered to that consumer group.

Q22. What happens if a consumer crashes?

An unacknowledged entry can remain pending. Another consumer can recover it using commands such as XAUTOCLAIM, then retry processing it.

Q23. Redis Pub/Sub vs. Redis Streams?
Feature	Pub/Sub	Streams
Stores messages for replay	No	Yes
Consumer groups	No	Yes
Acknowledgments	No	Yes
Offline recovery	No built-in replay	Supported
Typical use	Live notifications	Recoverable event processing

Level 5: Redis internals and advanced concepts
Q24. What is an eviction policy?

It determines which keys Redis removes when memory limits are reached.

Examples include allkeys-lru, allkeys-lfu, and volatile-ttl.

Q25. What is LRU?

Least Recently Used. A cache strategy that prioritizes removing keys that have not been accessed recently.

Q26. What is LFU?

Least Frequently Used. A strategy that prioritizes keys accessed less frequently.

Q27. What is Redis persistence?

Redis can preserve data through mechanisms such as:
- RDB: point-in-time snapshots.
- AOF: logs write operations for replay during recovery.
Persistence settings and their trade-offs affect how much data may be lost during a failure.

Q28. What is Redis replication?

A primary Redis instance can replicate data to replicas for redundancy and read scaling. Replication alone does not guarantee zero data loss.

Q29. What is Redis Sentinel?

A system for monitoring Redis primary and replica instances and coordinating automatic failover.

Q30. What is Redis Cluster?

A distributed Redis deployment that partitions keys across multiple primary nodes using hash slots.

Level 6: Node.js and Redis practical questions
Q31. How do you connect Redis to Node.js?

Install the official client:
npm install redis


Example:
import { createClient } from "redis";

const redis = createClient({
  url: process.env.REDIS_URL
});

redis.on("error", (err) => {
  console.error("Redis error:", err);
});

await redis.connect();

await redis.set("user:1", "Jugal");
console.log(await redis.get("user:1"));

await redis.close();


Q32. How do you cache a MongoDB query?
async function getUser(id) {
  const key = `user:${id}`;

  const cached = await redis.get(key);

  if (cached !== null) {
    return JSON.parse(cached);
  }

  const user = await User.findById(id).lean();

  if (user) {
    await redis.set(key, JSON.stringify(user), {
      EX: 60
    });
  }

  return user;
}


This is a simple cache-aside example. Production code should also handle Redis failures, stale data, and invalidation.

Q33. How do you prevent duplicate job processing?

Use an idempotent job handler, a stable job or event ID, and a durable processing mechanism. Redis locks can help coordinate work, but a lock alone does not guarantee exactly-once processing.

Q34. What happens if Redis goes down?

Your application may experience cache misses, failed session lookups, or failed queue operations, depending on how Redis is used. Use timeouts, bounded retries, monitoring, and an appropriate fallback strategy.

Q35. What is the difference between a Redis cache and a Redis queue?

A cache stores reusable data to speed up reads. A queue holds work to be processed. For reliable queues, delivery recovery, acknowledgments, persistence, and idempotency are important.

Practice: Test your Redis knowledge
Redis mini-test
4 of 5

1. Which Redis feature loses messages when subscribers are offline?

Redis Streams

Redis Pub/Sub

Redis persistence

Correct. Pub/Sub doesn't retain messages for replay by offline subscribers.


2. Which command sets a key to expire after 30 seconds?

SET key value EX 30

DEL key 30

TTL key 30

Correct. The EX option on SET specifies the expiration in seconds.


3. Which Redis structure supports consumer groups and acknowledgments?

String

Pub/Sub

Streams

Correct. Redis Streams supports consumer groups, pending entries, and XACK.


4. What does a cache hit mean?

Redis is down

Data was found in the cache

Data was deleted

Correct. A cache hit means the requested cached value is available.


5. Does Redis replication guarantee zero data loss?