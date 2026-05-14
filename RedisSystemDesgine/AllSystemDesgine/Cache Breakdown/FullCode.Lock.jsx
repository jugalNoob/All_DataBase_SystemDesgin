import l1Cache from "lru-cache";
import redis from "./redisClient.js";
import Register from "./models/Register.js";

// Initialize L1 cache
const l1 = new l1Cache({ max: 500, ttl: 60 * 1000 }); // 60 sec TTL

// Helper: fetch and cache data safely
async function fetchAndCache(key, dbFallbackFn, baseTTL = 300) {
  // Try L1 first
  const l1Data = l1.get(key);
  if (l1Data) return l1Data;

  // Try L2 (Redis)
  const redisData = await redis.get(key);
  if (redisData) {
    const parsed = JSON.parse(redisData);
    l1.set(key, parsed, { ttl: 60 * 1000 });
    return parsed;
  }

  // Distributed lock to prevent multiple refresh
  const lockKey = `lock:${key}`;
  const lock = await redis.set(lockKey, "1", { NX: true, EX: 10 });

  if (lock) {
    console.log(`🟢 Lock acquired for ${key}, refreshing cache...`);
    const data = await dbFallbackFn();

    // Randomized TTL to prevent cache avalanche
    const ttl = baseTTL + Math.floor(Math.random() * 60);

    // Save to Redis and L1
    await redis.set(key, JSON.stringify(data), "EX", ttl);
    l1.set(key, data, { ttl: 60 * 1000 });

    // Release lock
    await redis.del(lockKey);
    return data;
  } else {
    // Lock not acquired, return stale L1 or Redis cache
    // If both missing, wait briefly and retry once
    console.log(`🔵 Lock exists for ${key}, serving stale cache if available...`);
    if (l1Data) return l1Data;
    if (redisData) return JSON.parse(redisData);

    // Optional: small wait and retry (100ms)
    await new Promise(r => setTimeout(r, 100));
    return await fetchAndCache(key, dbFallbackFn, baseTTL);
  }
}

// Single-page API
export async function getStudents(req, res) {
  // --- Permanent Home Page Key ---
  const homeKey = "home:students:page1";
  const homeData = await fetchAndCache(homeKey, async () => {
    return await Register.find({}).limit(10); // precomputed homepage
  }, 600); // 10 min base TTL

  // --- Dynamic Student List Key ---
  const listKey = "students:list";
  const listData = await fetchAndCache(listKey, async () => {
    return await Register.find({}); // full student list
  }, 300); // 5 min base TTL

  // --- ETag versioning ---
  const version = await redis.get("students:version") || 0;
  const etag = `"v${version}"`;

  if (req.headers["if-none-match"] === etag) {
    return res.status(304).end(); // client cache valid
  }

  return res.status(200)
    .set("ETag", etag)
    .json({
      homePage: homeData,
      students: listData
    });
}



| Feature              | How It Works                                                                 |
| -------------------- | ---------------------------------------------------------------------------- |
| **L1 Cache**         | Ultra-fast in-memory cache for repeated requests on same server              |
| **Redis (L2)**       | Shared cache across servers, survives process restarts                       |
| **Distributed Lock** | Only **one process refreshes the cache** at a time → prevents cache stampede |
| **Randomized TTL**   | Adds 0–60 sec jitter to cache expiration → prevents cache avalanche          |
| **ETag Versioning**  | Clients can use `If-None-Match` header → avoids unnecessary data transfer    |
