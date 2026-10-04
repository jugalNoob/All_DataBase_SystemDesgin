Perfect 🔥 Let’s build a Production-Ready Fault-Tolerant Redis Caching System in Node.js.

This will include:

✅ L1 Cache (NodeCache)

✅ Redis Cluster (Failover ready)

✅ Retry (Exponential Backoff)

✅ Circuit Breaker

✅ Graceful Degradation

✅ Eviction Monitoring

✅ Metrics Logging

This is real system-design-level implementation.

🏗 Architecture Flow
Client Request
      ↓
L1 Cache (NodeCache)
      ↓ (miss)
Circuit Breaker
      ↓
Retry Wrapper
      ↓
Redis Cluster (Failover)
      ↓ (fail)
Graceful Degradation → DB

🚀 Full Production Implementation
import IORedis from "ioredis";
import NodeCache from "node-cache";
import CircuitBreaker from "opossum";

// ===============================
// 1️⃣ L1 Cache (Fast Memory)
// ===============================
const l1Cache = new NodeCache({ stdTTL: 60, checkperiod: 30 });

// ===============================
// 2️⃣ Redis Cluster (Failover)
// ===============================
const redis = new IORedis.Cluster([
  { host: "127.0.0.1", port: 6379 },
  { host: "127.0.0.1", port: 6380 },
  { host: "127.0.0.1", port: 6381 },
]);

// ===============================
// 3️⃣ Retry Pattern (Exponential)
// ===============================
async function retry(fn, retries = 3, delay = 200) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries - 1) throw err;
      console.log(`Retry attempt ${i + 1}`);
      await new Promise(r => setTimeout(r, delay));
      delay *= 2;
    }
  }
}

// ===============================
// 4️⃣ DB Fallback Simulation
// ===============================
async function fetchFromDB(key) {
  console.log("Fetching from DB...");
  return { id: key, name: "Student " + key };
}

// ===============================
// 5️⃣ Redis Operation Wrapped
// ===============================
async function getFromRedis(key) {
  return await retry(() => redis.get(key));
}

// ===============================
// 6️⃣ Circuit Breaker
// ===============================
const breaker = new CircuitBreaker(getFromRedis, {
  timeout: 500,
  errorThresholdPercentage: 50,
  resetTimeout: 5000,
});

breaker.on("open", () => console.warn("🚨 Circuit OPEN"));
breaker.on("halfOpen", () => console.log("⚡ Circuit HALF-OPEN"));
breaker.on("close", () => console.log("✅ Circuit CLOSED"));

// Graceful fallback
breaker.fallback(async (key) => {
  console.warn("⚠️ Redis Down → Graceful Degradation");
  return l1Cache.get(key) || await fetchFromDB(key);
});

// ===============================
// 7️⃣ Fault-Tolerant Cache Layer
// ===============================
async function getData(key) {
  // 1️⃣ Check L1
  let data = l1Cache.get(key);
  if (data) {
    console.log("L1 Hit");
    return data;
  }

  // 2️⃣ Try Redis via Circuit Breaker
  try {
    const redisData = await breaker.fire(key);
    if (redisData) {
      console.log("Redis Hit");
      data = JSON.parse(redisData);
      l1Cache.set(key, data);
      return data;
    }
  } catch (err) {
    console.error("Redis Error:", err.message);
  }

  // 3️⃣ Final DB Fallback
  console.log("Final DB Fallback");
  data = await fetchFromDB(key);

  l1Cache.set(key, data);
  await redis.set(key, JSON.stringify(data), "EX", 3600);

  return data;
}

// ===============================
// 8️⃣ Eviction Monitoring
// ===============================
let lastEvictions = 0;

async function monitorEvictions() {
  const info = await redis.info("stats");
  const match = info.match(/evicted_keys:(\d+)/);
  const evicted = match ? parseInt(match[1]) : 0;

  const diff = evicted - lastEvictions;
  if (diff > 0) {
    console.warn(`🔥 Redis evicted ${diff} keys!`);
  }

  lastEvictions = evicted;
}

setInterval(monitorEvictions, 5000);

// ===============================
// 9️⃣ Simulation
// ===============================
setInterval(async () => {
  const id = Math.floor(Math.random() * 5);
  const key = `student:${id}`;
  const result = await getData(key);
  console.log("Response:", result);
  console.log("--------------------------------------------------");
}, 2000);

🧠 What This Gives You
🔹 Retry

Handles temporary Redis network failures.

🔹 Circuit Breaker

Stops hitting Redis when it's unstable.

🔹 Failover

Redis Cluster automatically switches nodes.

🔹 Graceful Degradation

If Redis fails → fallback to L1 or DB.

🔹 Eviction Monitoring

Detects when Redis starts removing keys due to memory pressure.

🎯 Real Production Benefits

No single point of failure

Prevents cascading failures

Handles memory pressure

Keeps API responsive

Supports horizontal scaling

🏆 Next Level (Enterprise Grade)

If you want true enterprise-level system:

Add Prometheus metrics export

Add Redis Sentinel instead of manual cluster

Add stale-while-revalidate

Add distributed cache invalidation

Add rate limiting

Add bulkhead pattern

If you want, next I can show:

1️⃣ How Netflix-style microservices combine Redis + Circuit Breaker
2️⃣ How to design this for 10k+ RPM traffic
3️⃣ Interview-ready explanation (so you can answer system design confidently)