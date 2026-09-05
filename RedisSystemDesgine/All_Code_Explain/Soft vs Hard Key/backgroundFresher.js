async function refreshCache(
  cacheKey,
  lockKey,
  category
) {

  // Try to get lock

  const lock = await redis.set(
    lockKey,
    "1",
    "NX",
    "EX",
    10
  );


  // Another request is already refreshing
  if (!lock) {
    return;
  }


  try {

    console.log("Refreshing cache...");


    // Get latest data
    const products = await Product.find({
      category: category
    });


    // New soft + hard TTL

    const cacheData = {

      data: products,

      softExpireAt:
        Date.now() + 30_000,

      hardExpireAt:
        Date.now() + 60_000
    };


    // Store new cache

    await redis.set(
      cacheKey,
      JSON.stringify(cacheData),
      "EX",
      60
    );


    console.log("Cache refreshed");


  } finally {

    // Release lock

    await redis.del(lockKey);
  }
}