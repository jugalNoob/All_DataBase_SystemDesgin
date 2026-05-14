1️⃣ User Search API (GET)
app.get("/search", async (req, res) => {
  const { q, userId } = req.query;

  const userKey = `user:${userId}:searches`;

  // 🔹 Check duplicate
  const exists = await redis.sIsMember(userKey, q);

  if (!exists) {
    // 🔹 Update ranking
    await redis.zIncrBy("search:ranking", 1, q);

    // 🔹 Track user search
    await redis.sAdd(userKey, q);
  }

  // 🔹 Return dummy search results
  res.json({
    results: [`Result for ${q}`]
  });
});
