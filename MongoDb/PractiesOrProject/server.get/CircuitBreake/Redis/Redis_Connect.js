import IORedis from "ioredis";

const redis = new IORedis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,

  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
  connectTimeout: 10000,

  retryStrategy(times) {
    console.log(`🔁 Redis retry attempt ${times}`);

    if (times > 5) {
      console.log("❌ Stop retrying Redis");
      return null;
    }

    return Math.min(times * 200, 2000);
  }
});

// Events
redis.on("connect", () => console.log("✅ Redis connected"));
redis.on("ready", () => console.log("🚀 Redis ready"));
redis.on("reconnecting", () => console.log("🔁 Redis reconnecting..."));
redis.on("error", (err) => console.error("❌ Redis error:", err.message));
redis.on("end", () => console.log("💀 Redis connection closed"));

export default redis;
