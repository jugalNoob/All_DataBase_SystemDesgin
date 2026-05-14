// redisCircuit.js
import redis from "./redisClient.js";
import CircuitBreaker from "opossum";

async function redisGet(key) {
  return redis.get(key);
}

async function redisSet(key, value, ttl = 60) {
  return redis.set(key, value, "EX", ttl);
}

const options = {
  timeout: 3000,
  errorThresholdPercentage: 50,
  resetTimeout: 5000,
};

export const getBreaker = new CircuitBreaker(redisGet, options);
export const setBreaker = new CircuitBreaker(redisSet, options);

// fallback
getBreaker.fallback(() => null);





import { getBreaker, setBreaker } from "../circuit/redisCircuit.js";

const cacheKey = "users:1";

const cached = await getBreaker.fire(cacheKey);

if (cached) {
  console.log("⚡ Cache HIT");
  return JSON.parse(cached);
}

console.log("❌ Cache MISS");

// fetch from DB
const data = await fetchFromDB();

// store in cache
await setBreaker.fire(cacheKey, JSON.stringify(data), 60);


//////// ---------------------------->>> 


export async function getWithCache(cacheKey, dbFn, ttl = 60) {
  let cached = null;

  try {
    cached = await getBreaker.fire(cacheKey);
  } catch {}

  if (cached) {
    console.log("⚡ Cache HIT");
    return JSON.parse(cached);
  }

  console.log("❌ Cache MISS");

  try {
    const data = await dbFn();

    try {
      await setBreaker.fire(cacheKey, JSON.stringify(data), ttl);
    } catch {}

    return data;

  } catch (dbErr) {
    console.error("💥 DB failed");

    if (cached) {
      console.log("⚠️ Returning stale cache");
      return JSON.parse(cached);
    }

    throw dbErr;
  }
}
