Cache Breakdown (Hot Key Problem)

What Happens:

A very popular key (hot key) expires in the cache.

Suddenly many requests arrive at the same time.

All requests go to the database because the cache is empty.

This can overload the DB and slow down your service.

Example:

GET /homepage
Cache for "homepage" expired
1000 requests arrive at the same time
All 1000 requests hit the database
Database slows down or crashes

Simple Fixes

Distributed Lock (Mutex)

Only one process fetches the DB and refreshes the cache.

Other processes wait or use stale cache.

const lockKey = `lock:${key}`;
const lock = await redis.set(lockKey, "1", { NX: true, EX: 10 });

if (lock) {
  const data = await fetchFromDB();
  await redis.set(key, JSON.stringify(data), "EX", 300);
  redis.del(lockKey);
} else {
  // Serve stale cache or retry later
}


Pre-warming / Proactive Refresh

Refresh hot keys before they expire, e.g., every few minutes.

Longer TTL for Hot Keys

Set longer TTL for popular keys to reduce expiration frequency.

Simple Analogy:

“The library’s most popular book expires → all readers rush at once → librarian overwhelmed.”

Distributed lock → only one librarian fetches it, everyone else waits or reads cached copy.