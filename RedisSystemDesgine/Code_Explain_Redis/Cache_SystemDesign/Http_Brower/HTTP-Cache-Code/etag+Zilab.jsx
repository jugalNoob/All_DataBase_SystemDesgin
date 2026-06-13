import zlib from "node:zlib";
import { RegisterGet } from "../model/student.js";
import { generateETag } from "./Practies/Etag.js";
import redis from '../../config/redis/redisClient.js'

export const ApigetQuearyAdavanceRedis = async (req, res) => {
  try {




    const data = await RegisterGet.find();



    // 🔹 Generate ETag AFTER getting data
    const etag = generateETag(data);

    // 🔹 Check client cache
    if (req.headers["if-none-match"] === etag) {
      console.log("[ETag] 304 Not Modified");
      return res.status(304).end();
    }

    const jsonData = JSON.stringify(data);
    const acceptEncoding = req.headers["accept-encoding"] || "";

    if (acceptEncoding.includes("gzip")) {

      zlib.gzip(jsonData, (err, compressedData) => {
        if (err) {
          return res.status(500).json({ error: "Compression failed" });
        }

        res.setHeader("Content-Encoding", "gzip");
        res.setHeader("Content-Type", "application/json");
        res.setHeader("ETag", etag);
        res.setHeader("Cache-Control", "public, max-age=60");

        res.status(200).send(compressedData);
      });

    } else {

      res.setHeader("ETag", etag);
      res.setHeader("Cache-Control", "public, max-age=60");

      res.status(200).json(data);
    }

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



import crypto from 'node:crypto'
// 🔥 ETag generator
export function generateETag(data) {
  return crypto
    .createHash("md5")
    .update(JSON.stringify(data))
    .digest("hex");
}
 
