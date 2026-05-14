When server starts:

async function warmCache() {
  const trending = await db.getTrendingProducts();
  await redis.set("trending", JSON.stringify(trending), "EX", 300);
}

warmCache();
