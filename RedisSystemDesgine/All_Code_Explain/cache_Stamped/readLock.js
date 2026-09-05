
async function test(req, res) {
  try {

    const category = req.query.category;

    const cacheKey = `products:${category}`;
    const lockKey = `lock:${cacheKey}`;

    // 1. Check cache
    const data = await redis.get(cacheKey);

    if (data) {
      return res.json(JSON.parse(data));
    }

    // 2. Try to acquire lock
    const lock = await redis.set(
      lockKey,
      "1",
      "NX",
      "EX",
      10
    );

    // 3. We got the lock
    if (lock) {
      try {

        const products = await Product.find({
          category: category
        });

        // Cache for 60 seconds
        await redis.set(
          cacheKey,
          JSON.stringify(products),
          "EX",
          60
        );

        return res.json(products);

      } finally {

        // Release lock
        await redis.del(lockKey);

      }
    }

    // 4. Another request is loading MongoDB
    await sleep(100);

    const newData = await redis.get(cacheKey);

    if (newData) {
      return res.json(JSON.parse(newData));
    }

    return res.status(503).json({
      message: "Cache is being refreshed"
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server error"
    });

  } finally {

    console.log("jugal sharma");

  }
}