import  redis from "../../../../../config/redis/redisClient.js";
import l1Cache from "../../../../../config/redis/CachL1.js";

export const getCache = async (key) => {
  // 🔹 L1 Cache
  const l1 = l1Cache.get(key);
  if (l1) {
    console.log("L1 HIT");
    return l1;
  }

  // 🔹 L2 Cache (Redis)
  const redisData = await redis.get(key);
  if (redisData) {
    console.log("L2 HIT");

    const parsed = JSON.parse(redisData);

    // promote to L1
    l1Cache.set(key, parsed);

    return parsed;
  }

  return null;
};

export const setCache = async (key, value, ttl = 300) => {
  await redis.set(key, JSON.stringify(value), "EX", ttl);

  // Also update L1
  l1Cache.set(key, value);
};
