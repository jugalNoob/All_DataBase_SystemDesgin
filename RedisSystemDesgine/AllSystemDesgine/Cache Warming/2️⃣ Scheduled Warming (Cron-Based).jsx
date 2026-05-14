
2️⃣ Scheduled Warming (Cron-Based)

Use background job:

Every 5 minutes refresh popular keys.

setInterval(async () => {
  const data = await db.getTopUsers();
  await redis.set("top_users", JSON.stringify(data), "EX", 300);
}, 5 * 60 * 1000);
