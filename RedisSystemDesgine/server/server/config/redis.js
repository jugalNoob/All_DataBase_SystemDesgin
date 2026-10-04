import { createClient } from "redis";

export const redisClient = createClient();
export const redisPub = createClient();
export const redisSub = createClient();

redisClient.on("error", (err) => {
  console.log("Redis Client Error:", err);
});

redisPub.on("error", (err) => {
  console.log("Redis Publisher Error:", err);
});

redisSub.on("error", (err) => {
  console.log("Redis Subscriber Error:", err);
});

export const connectRedis = async () => {
  try {
    await redisClient.connect();
    await redisPub.connect();
    await redisSub.connect();

    console.log("✅ Redis Connected");
  } catch (error) {
    console.log("❌ Redis Connection Error:", error);
    throw error;
  }
};