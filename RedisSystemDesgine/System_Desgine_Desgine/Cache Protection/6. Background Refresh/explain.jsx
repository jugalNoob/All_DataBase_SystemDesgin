6. Background Refresh
Problem Solved

Avoids cache expiration.

Instead Of
Expire
   │
   ▼
Redis MISS

Refresh before expiry.

Flow
Cron Job
   │
   ▼
Fetch Latest Data
   │
   ▼
Update Redis

Users always hit cache.

Example

Home API

Trending Products
Top Categories
Banners

Refresh every 5 minutes.

Code Idea
cron.schedule("*/5 * * * *", async () => {

   const data = await getHomeData();

   await redis.set(
      "home:data",
      JSON.stringify(data)
   );

});