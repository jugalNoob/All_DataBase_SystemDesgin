1. Cache Warming

Cache is filled after the application is running.

Popular data is loaded into Redis gradually.

Example

User requests:

Product 101

Flow:

Redis MISS
    │
    ▼
MongoDB
    │
    ▼
Redis SET

Now cache is warm.

Second user:

Redis HIT

Fast response.


Scheduled Warming

Every hour:

Cron Job
   │
   ▼
Top Products
   │
   ▼
Redis SET

Example:

cron.schedule("0 * * * *", async () => {

   const products = await Product.find()
      .sort({ views: -1 })
      .limit(100);

   for (const p of products) {

      await redis.set(
         `product:${p._id}`,
         JSON.stringify(p)
      );

   }

});