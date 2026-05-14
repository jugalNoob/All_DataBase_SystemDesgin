async function refreshCacheWithRedlock(key, refreshFn, ttl = 300) {
  const lockKey = `lock:${key}`; // Lock name in Redlock
  const lockTTL = 10000; // Lock duration in milliseconds (10s)

  try {
    // Try to acquire lock
    const lock = await redlock.acquire([lockKey], lockTTL);
    console.log(`🟢 Redlock acquired for ${key}`);

    try {
      // Fetch new data from DB or API
      const newData = await refreshFn();

      // Randomized TTL to prevent cache avalanche
      const cacheTTL = ttl + Math.floor(Math.random() * 60);

      // Save to Redis (all nodes share same key)
      await redis1.set(key, JSON.stringify(newData), "EX", cacheTTL);
      console.log(`✅ Cache updated for ${key} with TTL ${cacheTTL}s`);

      return newData;
    } finally {
      // Release the lock safely
      await lock.release();
      console.log(`🔵 Redlock released for ${key}`);
    }
  } catch (err) {
    // Failed to acquire lock → another process is refreshing
    console.log(`⚪ Could not acquire Redlock for ${key}, using existing cache`);
    const cached = await redis1.get(key);
    if (cached) return JSON.parse(cached);

    // Optional: small wait and retry once
    await new Promise((r) => setTimeout(r, 100));
    return await refreshCacheWithRedlock(key, refreshFn, ttl);
  }
}
