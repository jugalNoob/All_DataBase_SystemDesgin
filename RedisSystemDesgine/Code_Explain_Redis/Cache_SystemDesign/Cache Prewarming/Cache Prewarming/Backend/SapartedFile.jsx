Proposed File Structure
project/
│
├─ server.js             # Main entry point
├─ routes/
│   └─ studentRoutes.js  # GET/POST APIs
├─ controllers/
│   └─ studentController.js  # Logic for GET/POST + cache handling
├─ cache/
│   ├─ l1Cache.js        # NodeCache instance
│   └─ redisClient.js    # Redis client instance
├─ cron/
│   └─ prewarmCache.js   # Prewarming logic with cron
├─ utils/
│   └─ generateETag.js   # ETag generator
└─ models/
    └─ Register.js       # Mongoose schema

1️⃣ server.js – Main Entry
import express from "express";
import studentRoutes from "./routes/studentRoutes.js";
import "./cron/prewarmCache.js"; // Import cron job

const app = express();
app.use(express.json());

// Register routes
app.use("/", studentRoutes);

const PORT = 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

2️⃣ cache/l1Cache.js – L1 Cache
import NodeCache from "node-cache";

const l1Cache = new NodeCache({ stdTTL: 60, checkperiod: 120 });
export default l1Cache;

3️⃣ cache/redisClient.js – Redis Client
import IORedis from "ioredis";

const redis = new IORedis({ host: "localhost", port: 6379 });

// Initialize version key if not exists
redis.setnx("students:version", 1);

export default redis;

4️⃣ utils/generateETag.js – ETag Generator
export function generateETag(data) {
  return `"${Buffer.from(JSON.stringify(data)).toString("base64").slice(0, 20)}"`;
}

5️⃣ controllers/studentController.js – GET/POST Logic
import l1Cache from "../cache/l1Cache.js";
import redis from "../cache/redisClient.js";
import RegisterGet from "../models/Register.js";
import { generateETag } from "../utils/generateETag.js";
import zlib from "zlib";

// --------------------
// GET API
// --------------------
export const getStudents = async (req, res) => {
  try {
    const version = await redis.get("students:version");
    const cacheKey = `students:list:v${version}`;
    const ttl = 60;

    let finalData;

    // L1 Cache
    const l1Data = l1Cache.get(cacheKey);
    if (l1Data) finalData = l1Data;
    else {
      const redisData = await redis.get(cacheKey);
      if (redisData) finalData = JSON.parse(redisData);
      else {
        const { name, email, country, page = 1, limit = 10 } = req.query;
        const query = {
          ...(name && { name: { $regex: name, $options: "i" } }),
          ...(email && { email: { $regex: email, $options: "i" } }),
          ...(country && { country: { $regex: country, $options: "i" } })
        };
        const skip = (page - 1) * limit;
        finalData = await RegisterGet.find(query).skip(skip).limit(Number(limit)).lean();

        await redis.set(cacheKey, JSON.stringify(finalData), "EX", 2000);
      }

      l1Cache.set(cacheKey, finalData, ttl);
    }

    const etag = generateETag(finalData);
    if (req.headers["if-none-match"] === etag) return res.status(304).end();

    const jsonData = JSON.stringify(finalData);
    const acceptEncoding = req.headers["accept-encoding"] || "";

    if (acceptEncoding.includes("gzip")) {
      zlib.gzip(jsonData, (err, compressedData) => {
        if (err) return res.status(500).json({ error: "Compression failed" });

        res.setHeader("Content-Encoding", "gzip");
        res.setHeader("Content-Type", "application/json");
        res.setHeader("ETag", etag);
        res.setHeader("Cache-Control", "public, max-age=60");
        res.status(200).send(compressedData);
      });
    } else {
      res.setHeader("ETag", etag);
      res.setHeader("Cache-Control", "public, max-age=60");
      res.status(200).json(finalData);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// --------------------
// POST API (invalidate cache)
// --------------------
export const postStudent = async (req, res) => {
  try {
    const { name, email, country } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Missing fields" });

    await RegisterGet.create({ name, email, country, createdAt: Date.now() });

    await redis.incr("students:version"); // Invalidate old cache
    l1Cache.flushAll();

    res.json({ success: true, message: "User created and cache invalidated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

6️⃣ routes/studentRoutes.js – Register Routes
import express from "express";
import { getStudents, postStudent } from "../controllers/studentController.js";

const router = express.Router();

router.get("/get", getStudents);
router.post("/post", postStudent);

export default router;

7️⃣ cron/prewarmCache.js – Prewarming Logic
import cron from "node-cron";
import l1Cache from "../cache/l1Cache.js";
import redis from "../cache/redisClient.js";
import RegisterGet from "../models/Register.js";

cron.schedule("50 8 * * *", async () => {
  try {
    console.log("⏰ Prewarming students:list cache before 9 AM traffic spike...");

    const version = await redis.get("students:version");
    const cacheKey = `students:list:v${version}`;
    const ttl = 60;

    const finalData = await RegisterGet.find({ country: "japan" }).limit(10).lean();

    await redis.set(cacheKey, JSON.stringify(finalData), "EX", 2000);
    l1Cache.set(cacheKey, finalData, ttl);

    console.log("✅ Prewarming complete!");
  } catch (err) {
    console.error("Prewarm failed:", err);
  }
});


✅ Benefits of this structure

Clean separation: routes → controllers → cache → cron → utils

Easy to maintain & scale

Prewarming runs automatically daily

Supports versioned cache, L1 + Redis, gzip, ETag