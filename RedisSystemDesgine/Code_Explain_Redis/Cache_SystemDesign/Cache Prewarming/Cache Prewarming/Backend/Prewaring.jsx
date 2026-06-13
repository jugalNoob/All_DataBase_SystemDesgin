// --------------------
// 5️⃣ Prewarm Cache Cron Job (run daily at 8:50 AM)
// --------------------
cron.schedule("50 8 * * *", async () => {
  try {
    console.log("⏰ Prewarming students:list cache before 9 AM traffic spike...");

    const version = await redis.get("students:version");
    const cacheKey = `students:list:v${version}`;
    const ttl = 60;

    // Fetch hot data from DB
    const finalData = await RegisterGet.find({ country: "japan" }).limit(10).lean();

    // Update Redis & L1
    await redis.set(cacheKey, JSON.stringify(finalData), "EX", 2000);
    l1Cache.set(cacheKey, finalData, ttl);

    console.log("✅ Prewarming complete!");
  } catch (err) {
    console.error("Prewarm failed:", err);
  }
});



Cron Job Line
cron.schedule("50 8 * * *", async () => {
  // prewarm cache code here
});

Breakdown of "50 8 * * *"

Cron syntax (5 fields for node-cron):

* * * * *
│ │ │ │ │
│ │ │ │ └─ Day of the week (0-7) (Sunday=0 or 7)
│ │ │ └──── Month (1-12)
│ │ └────── Day of month (1-31)
│ └──────── Hour (0-23)
└────────── Minute (0-59)

So "50 8 * * *" means:



| Field   | Value | Meaning                |
| ------- | ----- | ---------------------- |
| Minute  | 50    | At minute 50           |
| Hour    | 8     | At hour 8 (8 AM)       |
| Day     | *     | Every day of the month |
| Month   | *     | Every month            |
| Weekday | *     | Every day of the week  |



✅ Conclusion:

This cron runs daily at 8:50 AM.

Your cache prewarming will execute 10 minutes before 9 AM, so by 9 AM the cache is hot.

Optional: Change Time

For 9:00 AM: "0 9 * * *"

For 7:30 AM: "30 7 * * *"

For every 5 minutes: "*/5 * * * *"