4️⃣ Rolling Counters (e.g., last 7 days)

Sometimes you want weekly unique users:

PFMERGE unique_users:last7days \
  unique_users:2026-02-14 \
  unique_users:2026-02-15 \
  unique_users:2026-02-16 \
  unique_users:2026-02-17 \
  unique_users:2026-02-18 \
  unique_users:2026-02-19 \
  unique_users:2026-02-20

unique_users:last7days = approximate unique users last 7 days

Can be queried with PFCOUNT unique_users:last7days

🔹 5️⃣ Node.js Example
const redis = require('redis');
const client = redis.createClient();

async function addUniqueUser(userId) {
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const key = unique_users:${today};
  await client.pfAdd(key, userId);
}

async function getDailyUniqueUsers(date) {
  const key = unique_users:${date};
  const count = await client.pfCount(key);
  return count;
}

// Example: Merge last 7 days
async function getWeeklyUniqueUsers(dates) {
  const mergedKey = 'unique_users:last7days';
  await client.pfMerge(mergedKey, ...dates.map(d => unique_users:${d}));
  const count = await client.pfCount(mergedKey);
  return count;
}

Notes:

pfAdd → adds user to daily HLL

pfCount → returns approximate count

pfMerge → merges daily HLLs for rolling count

🔹 6️⃣ Expire Old Keys

Automatically delete old daily keys after 30–90 days:

EXPIRE unique_users:2026-02-20 2592000  # 30 days

Prevents Redis memory from growing indefinitely

Keep only the days needed for rolling counts

🔹 7️⃣ Integration with REST API + CDN

Flow:

Client → CDN → REST API → Redis HLL → DB

API endpoint example:

app.get('/analytics/unique-users', async (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const count = await client.pfCount(unique_users:${today});

  // Cache API response at CDN
  res.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=10');
  res.json({ date: today, uniqueUsers: count });
});

CDN caches for 30s → reduces load on API & Redis

Redis HLL handles millions of users/day efficiently

🔹 8️⃣ Memory Efficiency

Each daily HLL ≈ 12KB

30 days of data = 360KB → negligible memory even with millions of users

No duplicates counted, so extremely efficient vs Redis sets

🔹 9️⃣ Production Tips

Daily Keys: Always use YYYY-MM-DD → easy expiration & merging

Rolling Analytics: Use PFMERGE to get weekly/monthly unique users

TTL: Set 30–90 days for old daily HLLs

CDN Cache: Cache GET analytics endpoints with stale-while-revalidate

High Concurrency: Redis + HLL handles 10K+ concurrent writes easily

🔹 10️⃣ Summary


Redis HLL = fixed-memory, probabilistic unique counter

Daily keys = simple, scalable, easy to merge

Rolling counters = merge HLLs for weekly/monthly analytics

Integration with REST API + CDN caching → minimal load, fast responses

Perfect for high-scale apps with millions of users and C10K+ concurrency

If you want, I can now draw a complete architecture diagram showing:


REST API


Redis HLL daily counters

CDN caching with stale-while-revalidate

Rolling analytics for 7/30 days

C10K+ concurrent connections

This will be a production-ready blueprint for high-scale unique user tracking.

Do you want me to do that?