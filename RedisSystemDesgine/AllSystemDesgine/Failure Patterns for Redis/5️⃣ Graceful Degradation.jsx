Purpose: Keep the system functional at a lower level when Redis fails.

Example: fallback to L1 cache or DB when Redis is unavailable:

async function getStudent(key) {
  try {
    const data = await redis.get(key);
    if (data) return JSON.parse(data);
    // fallback to DB
    return await fetchStudentFromDB(key);
  } catch (err) {
    console.warn("Redis failed, using L1 cache or DB");
    const fallback = l1Cache.get(key) || await fetchStudentFromDB(key);
    return fallback;
  }
}


✅ Benefit: Users still get responses even if Redis is down.

6️⃣ Combining Patterns in One Flow

Retry for transient failures

Circuit Breaker to stop repeated failing requests

Failover for multi-node Redis

Graceful Degradation fallback to L1 cache or DB

const studentBreaker = new CircuitBreaker(
  (key) => retry(() => redis.get(key)),
  { timeout: 500, errorThresholdPercentage: 50, resetTimeout: 5000 }
);

studentBreaker.fallback(async (key) => {
  console.log("Fallback: Redis down, using L1 cache or DB");
  return l1Cache.get(key) || await fetchStudentFromDB(key);
});

const studentData = await studentBreaker.fire("student:123");

🔹 Key Takeaways