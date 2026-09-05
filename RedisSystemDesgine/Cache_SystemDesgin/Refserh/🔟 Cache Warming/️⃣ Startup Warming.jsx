
Startup Warming

Application starts:

Node.js starts
     ↓
Load important data
     ↓
Redis
     ↓
Application ready

Example:

Server restart
     ↓
Load configuration
Load popular products
Load homepage data
     ↓
Redis
Meaning

Warm the cache when the application starts.


When server starts:

async function warmCache() {
  const trending = await db.getTrendingProducts();
  await redis.set("trending", JSON.stringify(trending), "EX", 300);
}

warmCache();



4️⃣ Cache Warming

This is the broad concept.

Cache Warming = intentionally filling/refilling the cache with useful data.

Prewarming is one type of warming.

Common types:

Cache Warming
     │
     ├── Startup Warming
     │
     ├── Scheduled Warming
     │
     ├── Predictive Warming
     │
     └── Lazy Warming

Let's make these very simple.
