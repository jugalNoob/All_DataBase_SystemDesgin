4️⃣ Lazy Warming (Hybrid)

When first request misses:

app.get("/product/:id", async (req, res) => {
  const key = `product:${req.params.id}`;

  let cached = await redis.get(key);

  if (!cached) {
    const data = await db.getProduct(req.params.id);
    await redis.set(key, JSON.stringify(data), "EX", 300);
    return res.json(data);
  }

  res.json(JSON.parse(cached));
});