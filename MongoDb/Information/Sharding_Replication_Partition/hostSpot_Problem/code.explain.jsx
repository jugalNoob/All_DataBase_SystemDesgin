4. Example in your Node.js + Redis project
Suppose your API repeatedly runs this query:
const product = await Product.findOne({
  name: "iPhone"
});


Thousands of users request the same product, so MongoDB receives thousands of similar queries.

You can cache the result in Redis:
app.get("/product/:name", async (req, res) => {
  try {
    const key = `product:${req.params.name}`;

    // 1. Check Redis
    const cached = await redisClient.get(key);

    if (cached) {
      return res.json({
        source: "Redis",
        data: JSON.parse(cached)
      });
    }

    // 2. If cache misses, query MongoDB
    const product = await Product.findOne({
      name: req.params.name
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    // 3. Save the result for 60 seconds
    await redisClient.set(
      key,
      JSON.stringify(product),
      { EX: 60 }
    );

    res.json({
      source: "MongoDB",
      data: product
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
});


Now repeated requests can use Redis instead of querying MongoDB every time.

However, this can create a hot Redis key if one key receives enormous traffic. In that case, techniques such as local caching, request coalescing, and distributing reads may help.
5. Remember the difference
- Hotspot: One resource gets too much traffic.
- Load balancing: Distributes traffic across servers.
- Sharding: Distributes data across database partitions.
- Caching: Reduces repeated work.
Interview answer: "The hotspot problem occurs when a single node, database partition, or resource receives disproportionately high traffic, causing a performance bottleneck. We can mitigate it using caching, load balancing, appropriate partition keys, and read replicas, depending on the source of the hotspot."