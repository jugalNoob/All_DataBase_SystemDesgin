📊 2️⃣ Trending API (Top Ranking)
app.get("/trending", async (req, res) => {
  const top = await redis.zRange("search:ranking", 0, 9, {
    REV: true
  });

  res.json({ trending: top });
});