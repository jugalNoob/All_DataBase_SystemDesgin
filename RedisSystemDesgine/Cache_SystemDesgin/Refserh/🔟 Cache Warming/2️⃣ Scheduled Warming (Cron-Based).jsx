
2️⃣ Scheduled Warming (Cron-Based)

Use background job:

Every 5 minutes refresh popular keys.

setInterval(async () => {
  const data = await db.getTopUsers();
  await redis.set("top_users", JSON.stringify(data), "EX", 300);
}, 5 * 60 * 1000);


Scheduled Warming

Use Cron/BullMQ/etc.

Every 10 minutes

Cron
 ↓
DB
 ↓
Redis

Example:

cron.schedule("*/10 * * * *", async () => {
    await warmPopularProducts();
});
Meaning

Refresh cache at fixed times.

