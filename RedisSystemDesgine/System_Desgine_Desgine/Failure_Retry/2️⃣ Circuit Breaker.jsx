Purpose: Prevent cascading failures by stopping requests to a failing service temporarily.

Example: Redis is down or too slow → stop trying for a short period

Libraries: opossum (Node.js)

import CircuitBreaker from "opossum";
import IORedis from "ioredis";

const redis = new IORedis({ host: "localhost", port: 6379 });

async function getRedisKey(key) {
  return await redis.get(key);
}

// Wrap Redis call in circuit breaker
const breaker = new CircuitBreaker(getRedisKey, {
  timeout: 500, // fail if Redis > 0.5s
  errorThresholdPercentage: 50, // open circuit if >50% fails
  resetTimeout: 5000, // retry after 5s
});

breaker.fallback(() => {
  console.warn("Circuit open: returning fallback value");
  return null; // fallback (e.g., L1 cache)
});

breaker.on("open", () => console.warn("Circuit breaker OPEN!"));
breaker.on("halfOpen", () => console.log("Circuit breaker HALF-OPEN"));
breaker.on("close", () => console.log("Circuit breaker CLOSED"));

// Usage
const data = await breaker.fire("student:123");


✅ Benefit: Redis issues won’t cascade into your API, requests fail fast.