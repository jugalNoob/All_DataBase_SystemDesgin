Cache Prewarming🔥 6️⃣ Cache Prewarming (Advanced)

Before traffic spike (like 9 AM):

1️⃣ Setup L1 + Redis
import express from "express";
import NodeCache from "node-cache";
import IORedis from "ioredis";
import Register from "./models/Register.js"; // Your MongoDB model

const app = express();
app.use(express.json());

// L1 in-memory cache
const l1Cache = new NodeCache({ stdTTL: 60, checkperiod: 120 });

// Redis connection
const redis = new IORedis({ host: "localhost", port: 6379 });

// Initialize version key if not exists
await redis.setnx("students:version", 0);

2️⃣ GET API with versioned caching
app.get("/get", async (req, res) => {
  try {
    // Get current version
    const version = await redis.get("students:version") || 0;
    const cacheKey = `students:list:v${version}`;

    // 1️⃣ Check L1 cache
    let data = l1Cache.get(cacheKey);
    if (data) return res.json({ source: "l1-cache", data });

    // 2️⃣ Check Redis cache
    const cached = await redis.get(cacheKey);
    if (cached) {
      data = JSON.parse(cached);
      l1Cache.set(cacheKey, data);
      return res.json({ source: "redis-cache", data });
    }

    // 3️⃣ Fetch from DB
    data = await Register.find().lean();

    // Save to caches
    await redis.set(cacheKey, JSON.stringify(data), "EX", 3600); // Redis TTL 1h
    l1Cache.set(cacheKey, data, 3600); // L1 TTL 1h

    return res.json({ source: "db", data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

3️⃣ POST API that updates version
app.post("/post", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Missing fields" });

    const newUser = { name, email, createdAt: Date.now() };
    await Register.create(newUser);

    // Increment version → invalidates old cache
    await redis.incr("students:version");
    l1Cache.flushAll(); // optional: clear old L1 cache

    return res.json({ success: true, message: "User created" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

4️⃣ Optional: Prewarm Cache

// Prewarm cache every morning at 8:50 AM (before traffic spike)
const prewarmCache = async () => {
  const version = await redis.get("students:version") || 0;
  const cacheKey = `students:list:v${version}`;

  const data = await Register.find().lean();
  await redis.set(cacheKey, JSON.stringify(data), "EX", 3600);
  l1Cache.set(cacheKey, data, 3600);

  console.log("🔥 Cache prewarmed for /get");
};

// Example: prewarm on server start
prewarmCache();

✅ Benefits of this setup

High traffic safe: /get hits L1 → Redis → DB in order, reducing DB load.

Automatic invalidation: POST increments version, so GET sees fresh data.

Optional prewarming: ensures cache is ready before spikes.

Works in distributed environments if all servers share the same Redis.