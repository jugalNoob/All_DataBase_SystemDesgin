1️⃣ Multi-Level Caching Concept

2:: L1 Cache:

In-memory cache (e.g., node-cache, lru-cache).

Ultra-fast access (~nanoseconds to microseconds).

Scope: single server process.

Good for: very frequent reads, temporary storage.

2:: L2 Cache:

Distributed cache (e.g., Redis).

Slightly slower (~milliseconds), but shared across multiple servers.

Good for: data that needs to be shared across multiple app instances.

Flow:

Check L1 (fastest). If hit → return.

Check L2 (Redis). If hit → populate L1 → return.

Fetch from DB → store in both L1 & L2 → return.

2️⃣ Sample Node.js Code


import l1Cache from "lru-cache"; // or any in-memory cache
import redis from "./redisClient.js"; // your Redis client

// Initialize L1 cache
const l1 = new l1Cache({ max: 500, ttl: 60 * 1000 }); // 60 sec TTL

export async function getStudents(req, res) {
  const cacheKey = "students:list";

  // -------- L1 Cache --------
  const l1Data = l1.get(cacheKey);
  if (l1Data) {
    console.log("✅ L1 cache hit");
    return sendResponse(res, l1Data);
  }

  // -------- L2 Cache (Redis) --------
  const redisData = await redis.get(cacheKey);
  if (redisData) {
    const parsed = JSON.parse(redisData);
    console.log("✅ L2 cache hit, populating L1");
    l1.set(cacheKey, parsed, { ttl: 60 * 1000 }); // populate L1 for next requests
    return sendResponse(res, parsed);
  }

  // -------- DB Fallback --------
  const finalData = await fetchStudentsFromDB(); // replace with your DB call

  // Store in both caches
  await redis.set(cacheKey, JSON.stringify(finalData), "EX", 300); // 5 min TTL
  l1.set(cacheKey, finalData, { ttl: 60 * 1000 });

  console.log("✅ Data fetched from DB and cached");
  return sendResponse(res, finalData);
}

// Helper function
function sendResponse(res, data) {
  return res.status(200).json({ data });
}


| Feature      | L1 Cache           | L2 Cache (Redis)         |
| ------------ | ------------------ | ------------------------ |
| Access speed | Ultra-fast         | Fast                     |
| Scope        | Single process     | Distributed              |
| Memory cost  | Limited by process | Can scale                |
| TTL          | Short              | Longer                   |
| Use case     | Hot data           | Shared cache, large data |



4️⃣ Optional Improvements for Production

Cache Stampede Protection

Prevent multiple requests from DB if cache expires.

Use locks or setnx in Redis.

Cache Invalidation

On updates, delete/update both L1 & Redis to avoid stale data.

ETag / Conditional GET

For APIs, send ETag headers to allow client-side caching.

Metrics & Monitoring

Track L1 hits/misses and Redis hits/misses for optimization.