async function test(req, res) {

  try {

    const category = req.query.category;

    const cacheKey = `products:${category}`;
    const lockKey = `lock:${cacheKey}`;

    // =====================================
    // 1. Check Redis
    // =====================================

    const data = await redis.get(cacheKey);

    if (data) {

      const cache = JSON.parse(data);

      const now = Date.now();


      // =====================================
      // 2. CACHE IS FRESH
      // =====================================

      if (now < cache.softExpireAt) {

        return res.json({
          source: "fresh-cache",
          data: cache.data
        });
      }


      // =====================================
      // 3. SOFT TTL EXPIRED
      // =====================================

      if (
        now >= cache.softExpireAt &&
        now < cache.hardExpireAt
      ) {

        // Return old data immediately
        res.json({
          source: "stale-cache",
          data: cache.data
        });


        // =====================================
        // Background refresh
        // =====================================

        refreshCache(
          cacheKey,
          lockKey,
          category
        );

        return;
      }

    }


    // =====================================
    // 4. CACHE MISS / HARD EXPIRED
    // =====================================

    const lock = await redis.set(
      lockKey,
      "1",
      "NX",
      "EX",
      10
    );


    // =====================================
    // 5. WE GOT LOCK
    // =====================================

    if (lock) {

      try {

        const products = await Product.find({
          category: category
        });


        // =====================================
        // Create cache
        // =====================================

        const cacheData = {

          data: products,

          // Soft TTL = 30 seconds
          softExpireAt: Date.now() + 30_000,

          // Hard TTL = 60 seconds
          hardExpireAt: Date.now() + 60_000
        };


        // =====================================
        // Redis hard TTL = 60 seconds
        // =====================================

        await redis.set(
          cacheKey,
          JSON.stringify(cacheData),
          "EX",
          60
        );


        return res.json({
          source: "database",
          data: products
        });

      } finally {

        // Release lock
        await redis.del(lockKey);
      }
    }


    // =====================================
    // 6. Another request is refreshing
    // =====================================

    await sleep(100);


    const newData = await redis.get(cacheKey);


    if (newData) {

      const parsed = JSON.parse(newData);

      return res.json({
        source: "cache-after-wait",
        data: parsed.data
      });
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