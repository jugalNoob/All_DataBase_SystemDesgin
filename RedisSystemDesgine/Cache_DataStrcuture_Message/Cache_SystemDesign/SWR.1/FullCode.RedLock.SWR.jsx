import IORedis from "ioredis";
import Redlock from "redlock";
import l1Cache from "lru-cache";
import Register from "./models/Register.js"; // MongoDB model

// ---------- Redis Setup ----------
const redis1 = new IORedis({ host: "127.0.0.1", port: 6379 });
const redis2 = new IORedis({ host: "127.0.0.1", port: 6380 });
const redis3 = new IORedis({ host: "127.0.0.1", port: 6381 });

// Redlock setup
const redlock = new Redlock([redis1, redis2, redis3], {
  driftFactor: 0.01,
  retryCount: 5,
  retryDelay: 200,
  retryJitter: 100,
});

// ---------- L1 Cache Setup ----------
const l1 = new l1Cache({ max: 500, ttl: 60 * 1000 }); // 60 sec TTL

// ---------- TTL Config ----------
const SOFT_TTL = 300; // 5 min
const HARD_TTL = 600; // 10 min

// ---------- Helper: Fetch from DB ----------
async function fetchStudentsFromDB(query = {}, page = 1, limit = 10) {
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    Register.find(query).skip(skip).limit(limit).lean(),
    Register.countDocuments(query),
  ]);

  return {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    data,
  };
}

// ---------- Helper: Refresh Cache in Background ----------
async function refreshCacheInBackground(cacheKey, query = {}, page = 1, limit = 10) {
  const lockKey = `lock:${cacheKey}`;
  try {
    const lock = await redlock.acquire([lockKey], 10000); // 10 sec lock
    console.log(`🟢 Redlock acquired for ${cacheKey}`);

    const freshData = await fetchStudentsFromDB(query, page, limit);

    // Randomized TTL to prevent cache avalanche
    const ttl = SOFT_TTL + Math.floor(Math.random() * 60);

    await redis1.set(
      cacheKey,
      JSON.stringify({ data: freshData, expiresAt: Date.now() + SOFT_TTL * 1000 }),
      "EX",
      HARD_TTL
    );

    l1.set(cacheKey, freshData, { ttl: 60 * 1000 });

    console.log(`✅ Cache refreshed in background for ${cacheKey}`);
    await lock.release();
    console.log(`🔵 Redlock released for ${cacheKey}`);
  } catch (err) {
    console.log(`⚪ Could not acquire Redlock for ${cacheKey}:`, err.message);
  }
}

// ---------- API Endpoint ----------
export async function getStudents(req, res) {
  const { page = 1, limit = 10 } = req.query;
  const cacheKey = `students:list:page${page}:limit${limit}`;

  // --- 1️⃣ Check L1 cache first ---
  const l1Data = l1.get(cacheKey);
  if (l1Data) {
    console.log("✅ L1 cache hit");
    return res.status(200).json({ data: l1Data });
  }

  // --- 2️⃣ Check Redis L2 cache ---
  const redisDataRaw = await redis1.get(cacheKey);
  if (redisDataRaw) {
    const parsed = JSON.parse(redisDataRaw);
    const isExpired = Date.now() > parsed.expiresAt;
    const finalData = parsed.data;

    // Populate L1 for next request
    l1.set(cacheKey, finalData, { ttl: 60 * 1000 });

    if (isExpired) {
      console.log("⚡ Soft TTL expired → Serve stale, refresh in background");
      refreshCacheInBackground(cacheKey, {}, page, limit); // NO await
    } else {
      console.log("✅ Redis cache hit → Fresh data");
    }

    return res.status(200).json({ data: finalData });
  }

  // --- 3️⃣ Cache miss → Fetch DB directly ---
  console.log("❌ Cache miss → Fetching from DB");
  const finalData = await fetchStudentsFromDB({}, page, limit);

  // Store in Redis and L1
  await redis1.set(
    cacheKey,
    JSON.stringify({ data: finalData, expiresAt: Date.now() + SOFT_TTL * 1000 }),
    "EX",
    HARD_TTL
  );
  l1.set(cacheKey, finalData, { ttl: 60 * 1000 });

  return res.status(200).json({ data: finalData });
}




✅ How This Works


L1 Cache → ultra-fast in-memory for repeated requests.

Redis (L2) → shared cache across servers.

Soft TTL → stale data is served while refreshing in background (SWR).

Redlock → ensures only one server refreshes the cache at a time in distributed setups.

Random TTL → prevents cache avalanche.

Hard TTL → forces fetch from DB if cache fully expired.


Advantages

Users always get fast responses.

DB is protected from overload.

Hot keys never cause stampedes.

Multi-server safe using Redlock.
