Let's learn these Redis interview questions in simple English, with examples and commands you can run yourself.
Redis Interview Questions & Answers
Q1. What is Redis?
Answer: Redis is an in-memory data store used for caching, session storage, counters, messaging, and other fast data-access tasks.

For example, suppose your Node.js API fetches user information from MongoDB. You can store a copy in Redis so the next request can retrieve it faster.
Client → Node.js → Redis → Return data
                    ↓
                Cache miss
                    ↓
                 MongoDB


Redis supports different data structures, including strings, hashes, lists, sets, sorted sets, and streams.
Q2. What type of storage does the Redis database use?
Answer: Redis primarily uses RAM (Random Access Memory) to store and access data, and it can optionally use disk-based persistence to save data for recovery.

Redis can use:
- RAM: Fast access to data while Redis is running.
- Disk: RDB snapshots and/or AOF logs can preserve data across restarts, depending on configuration.
For example:
SET user:1 "Jugal"
GET user:1


Redis stores the key user:1 and its value in its data store, typically in RAM.
Q3. What does “in-memory” mean?
Answer: In-memory means data is stored in the computer's main memory (RAM) for fast access.

Think of RAM as your working desk and disk as a filing cabinet.









RAM — Working desk

Very fast access, but volatile: its contents are lost when power is removed unless saved elsewhere.












Disk — Filing cabinet

Designed to retain stored data when the computer is turned off.



Redis uses RAM for its active dataset, which is one reason it can access data quickly. Persistence can save data to disk, but it does not mean every Redis read must come from disk.
Q4. Does Redis provide me with RAM to store data?
Answer: Yes, Redis uses the RAM available to the machine or managed service where Redis runs. But Redis does not provide unlimited RAM for free.

For example, if your Redis server has a memory limit of 100 MB, you must manage the amount of data stored within that limit.

Check Redis memory using the Redis CLI:
INFO memory


Example output:
used_memory:5242880
used_memory_human:5.00M
maxmemory:104857600
maxmemory_human:100.00M


This example means:
- used_memory_human: approximately 5 MB currently used.
- maxmemory_human: configured limit of 100 MB.
These are illustrative values, not your actual Redis usage.
Q5. Can I check keys and Redis memory?
Answer: Yes. Redis provides commands to inspect keys, individual key sizes, and total memory usage.
Command	Purpose
INFO memory	Shows memory statistics
DBSIZE	Counts keys in the current database
MEMORY USAGE user:1	Estimates memory used by a key
TYPE user:1	Shows the value's data type
TTL user:1	Shows the key's remaining expiration time
SCAN 0	Iterates over keys without the blocking behavior of KEYS *
Try these commands:
SET user:1 "Jugal"

GET user:1

TYPE user:1

MEMORY USAGE user:1

DBSIZE

INFO memory


To inspect keys safely on a larger Redis instance, use SCAN:
SCAN 0 MATCH user:* COUNT 100


MEMORY USAGE reports an estimate of the memory used by the key and its value. Total Redis memory also includes overhead from data structures, clients, buffers, and other allocations.
Q6. Why is Redis so fast?
Answer: Redis is fast for several reasons:
1. RAM-based access: It avoids the disk access typically required for database reads that are not already cached in memory.
2. Efficient data structures: Redis implements optimized structures for common operations.
3. Low overhead: Simple commands often require little processing.
4. Network efficiency: Redis uses a lightweight request-response protocol.
5. Event-driven I/O: Redis handles many client connections efficiently.
For example, compare these two situations:
Without a Redis cache
API → MongoDB query → Return result
MongoDB performs the query for each uncached request.


With a Redis cache
API → Redis lookup → Return cached result
A cache hit avoids repeating the MongoDB query.


Redis is not always faster for every operation. Performance depends on network latency, data size, workload, query complexity, and configuration.
Q7. What is the cache system in Redis, and why not use MongoDB's cache?
Answer: Redis is commonly used as an application-level cache. It keeps frequently requested results available so your application does not need to query MongoDB every time.

First, an important distinction: MongoDB also uses caching internally. MongoDB's WiredTiger storage engine maintains an internal cache in memory. So it's not correct to say MongoDB has no cache system.

The difference is how the cache is used and controlled.
Feature	Redis application cache	MongoDB internal cache
Main purpose	Reuse application data across requests	Speed up database operations
Managed by	Your application and Redis configuration	MongoDB storage engine
What it stores	Values you explicitly cache	Internal database pages and data structures
Can your API directly retrieve cached values?	Yes, using Redis commands	Your application normally queries MongoDB
TTL	Can set per-key expiration	Internal cache doesn't act as a general per-document TTL cache
Extra infrastructure	Usually requires a Redis service	Built into MongoDB
Example: Without Redis
Suppose 1,000 users request the same product.
1,000 requests
      ↓
   MongoDB
      ↓
 1,000 queries


Example: With Redis
If the product remains cached and all requests use the same key:
1,000 requests
      ↓
    Redis
      ↓
Cache hit → return cached product

Cache miss → query MongoDB → save in Redis


After the initial cache miss, subsequent requests can reuse the cached result until it expires or is invalidated.
How to implement Redis caching in Node.js
async function getProduct(id) {
  const key = `product:${id}`;

  // 1. Check Redis
  const cached = await redis.get(key);

  if (cached !== null) {
    return JSON.parse(cached);
  }

  // 2. Cache miss: query MongoDB
  const product = await Product.findById(id).lean();

  if (product) {
    // 3. Cache for 60 seconds
    await redis.set(key, JSON.stringify(product), {
      EX: 60
    });
  }

  // 4. Return data
  return product;
}


Remember: Redis caching can reduce repeated MongoDB queries, but it adds another service to manage. You also need to handle stale data, invalidation, memory limits, and Redis failures. For data that changes frequently or is rarely requested, caching may not be worth the extra complexity.

Quick revision
- Redis: An in-memory data store.
- In-memory: Data kept in RAM for fast access.
- RAM: The machine's working memory used by Redis.
- INFO memory: Checks Redis memory statistics.
- MEMORY USAGE key: Estimates memory consumed by a key.
- Why Redis is fast: RAM-based access, efficient data structures, and low overhead.
- Redis cache vs. MongoDB cache: Redis is an application-accessible cache; MongoDB also has an internal storage-engine cache.