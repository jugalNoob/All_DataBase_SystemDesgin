Cache Breakdown
One hot key expires
Distributed Lock + SWR + Background Refresh



1. Distributed Lock — strongest general solution
100,000 requests
       ↓
   Redis MISS
       ↓
   Try Lock
       ↓
 ┌─────┴─────┐
 │           │
Winner      Others
 │           │
 ▼           ▼
DB          Wait
 │           │
 ▼           │
Redis ◄──────┘

Node.js + Redis:

async function getProduct(id) {

    const key = `product:${id}`;
    const lockKey = `lock:${key}`;

    // 1. Check cache
    const cached = await redis.get(key);

    if (cached) {
        return JSON.parse(cached);
    }

    // 2. Try to acquire lock
    const lock = await redis.set(
        lockKey,
        "1",
        "NX",
        "EX",
        5
    );

    if (lock) {

        // Only one request reaches here
        const product = await Product.findById(id);

        await redis.set(
            key,
            JSON.stringify(product),
            "EX",
            300
        );

        await redis.del(lockKey);

        return product;
    }

    // Other requests wait
    await new Promise(resolve =>
        setTimeout(resolve, 50)
    );

    // Check cache again
    const data = await redis.get(key);

    return JSON.parse(data);
}
Why?

Without lock:

1000 requests
 ↓
1000 DB queries

With lock:

1000 requests
 ↓
1 DB query
 ↓
Redis
 ↓
999 requests read Redis
2. SWR — Don't let the key become unavailable

Stale-While-Revalidate is another excellent solution.

Instead of:

TTL expires
 ↓
Cache disappears
 ↓
DB

keep stale data temporarily:

Fresh
  ↓
TTL expires
  ↓
Stale data
  ↓
Return stale immediately
  ↓
Background refresh

Example:

const cached = await redis.get(key);

if (cached) {

    const data = JSON.parse(cached);

    // Return immediately
    refreshInBackground(id);

    return data;
}

The user doesn't wait for the DB.

3. Background Refresh

For extremely hot keys, don't wait for expiration.

Example:

TTL = 300 seconds

Refresh at:

250 seconds

instead of:

300 seconds → expires

Flow:

Popular Product
      ↓
Redis
      ↓
250 sec
      ↓
Background Worker
      ↓
Database
      ↓
Redis refreshed
      ↓
Users continue getting HIT

This is particularly useful for:

Trending products
Popular posts
Homepage data
Configuration
Frequently requested API responses
4. Random TTL / Jitter

Jitter is not the main solution for one hot key, but it can reduce synchronized expiration across related keys.

Instead of:

TTL = 300

use:

const ttl =
    300 + Math.floor(Math.random() * 60);

Possible:

300
317
342
351
329

This is more important for Cache Avalanche, where many keys expire together.

For Breakdown, I'd prioritize:

Distributed Lock
        ↓
SWR
        ↓
Background Refresh
5. Request Coalescing / In-flight Deduplication

If you're running one Node.js process, you can avoid multiple identical DB requests without Redis locking.

const inFlight = new Map();

async function getProduct(id) {

    const key = `product:${id}`;

    const cached = await redis.get(key);

    if (cached) {
        return JSON.parse(cached);
    }

    // Already fetching?
    if (inFlight.has(key)) {
        return inFlight.get(key);
    }

    const promise = fetchAndCache(id);

    inFlight.set(key, promise);

    try {
        return await promise;
    } finally {
        inFlight.delete(key);
    }
}

Then:

1000 requests
     ↓
Cache MISS
     ↓
inFlight Map
     ↓
ONE DB query
     ↓
1000 requests share result
Important

This works inside one Node.js process.

If you have:

Node 1
Node 2
Node 3
Node 4

each process has its own Map.

Then use a distributed lock with Redis or another coordination mechanism.

6. What I would use in your production system

For your Node.js + Redis architecture:

                     Request
                        │
                        ▼
                    L1 Cache
                        │
                     MISS
                        ▼
                    Redis L2
                        │
                     MISS
                        ▼
              Is key extremely hot?
                        │
                       YES
                        ▼
                Distributed Lock
                  /           \
              Winner         Others
                │               │
                ▼               │
                DB          Wait briefly
                │               │
                ▼               │
              Redis ◄───────────┘
                │
                ▼
              L1 Cache

And for your most popular keys:

Distributed Lock
       +
SWR
       +
Background Refresh