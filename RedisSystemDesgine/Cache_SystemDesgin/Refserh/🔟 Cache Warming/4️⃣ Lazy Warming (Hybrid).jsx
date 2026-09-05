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



Lazy Warming

This is interesting because it doesn't require knowing future traffic.

User requests product
       ↓
Cache MISS
       ↓
DB
       ↓
Redis
       ↓
Return

The first request "warms" the cache.

Meaning

The cache gets populated naturally when users request the data.

This is very similar to normal Cache-Aside behavior.