2. Cache Prewarming

Prewarming means:

Fill Redis BEFORE traffic arrives.

Usually during:

Server startup
Deployment
Restart
Redis recovery
Flow

Server starts:

Node.js Startup
      │
      ▼
Load Top Products
      │
      ▼
Redis SET
      │
      ▼
Ready For Users

Users never see a cache miss.

Example

Server boot:

async function prewarm() {

   const products = await Product.find()
      .limit(100);

   for (const p of products) {

      await redis.set(
         `product:${p._id}`,
         JSON.stringify(p)
      );

   }
}

prewarm();


Real Instagram Example

Popular posts:

Post 1
Post 2
Post 3
Post 4

When Redis restarts:

Without Prewarming
1M Users
    │
    ▼
Redis MISS
    │
    ▼
MongoDB

Database gets hammered.

With Prewarming
Redis Start
    │
    ▼
Load Trending Posts
    │
    ▼
Redis Ready

Users immediately get cache hits.