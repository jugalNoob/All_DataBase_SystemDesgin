import express from "express";
import NodeCache from "node-cache";
import IORedis from "ioredis";
import cron from "node-cron";
import zlib from "zlib";
import RegisterGet from "./models/Register.js"; // MongoDB model

const app = express();
app.use(express.json());

// --------------------
// 1️⃣ L1 & Redis Setup
// --------------------
const l1Cache = new NodeCache({ stdTTL: 60, checkperiod: 120 });
const redis = new IORedis({ host: "localhost", port: 6379 });

// Initialize version key if not exists
await redis.setnx("students:version", 1);

// --------------------
// 2️⃣ ETag Generator
// --------------------
function generateETag(data) {
  return `"${Buffer.from(JSON.stringify(data)).toString("base64").slice(0, 20)}"`;
}

// --------------------
// 3️⃣ GET API
// --------------------
app.get("/get", async (req, res) => {
  try {
    const version = await redis.get("students:version");
    const cacheKey = `students:list:v${version}`;
    const ttl = 60; // L1 TTL in seconds

    let finalData;

    // 🔹 L1 Cache
    const l1Data = l1Cache.get(cacheKey);
    if (l1Data) {
      console.log("[L1] Cache Hit");
      finalData = l1Data;
    } else {
      console.log("[L1] Miss → Checking L2 (Redis)");

      // 🔹 Redis Cache
      let redisData = await redis.get(cacheKey);
      if (redisData) {
        console.log("[L2] Cache Hit");
        finalData = JSON.parse(redisData);
      } else {
        console.log("[L2] Miss → Fetching DB");

        // 🔹 DB Fetch (apply query params)
        const { name, email, country, page = 1, limit = 10 } = req.query;
        const query = {
          ...(name && { name: { $regex: name, $options: "i" } }),
          ...(email && { email: { $regex: email, $options: "i" } }),
          ...(country && { country: { $regex: country, $options: "i" } })
        };

        const skip = (page - 1) * limit;
        finalData = await RegisterGet.find(query).skip(skip).limit(Number(limit)).lean();

        // 🔹 Update Redis
        await redis.set(cacheKey, JSON.stringify(finalData), "EX", 2000); // 2000 sec
      }

      // 🔹 Update L1
      l1Cache.set(cacheKey, finalData, ttl);
    }

    // 🔹 Generate ETag
    const etag = generateETag(finalData);

    if (req.headers["if-none-match"] === etag) {
      console.log("[ETag] 304 Not Modified");
      return res.status(304).end();
    }

    const jsonData = JSON.stringify(finalData);
    const acceptEncoding = req.headers["accept-encoding"] || "";

    // 🔹 Gzip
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
});

// -------