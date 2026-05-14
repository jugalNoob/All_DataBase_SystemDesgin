export const getStudents = asyncHandler(async (req, res) => {
  const cacheKey = "students:list";

  // Get version from Redis (ETag)
  const version = await redis.get("students:version") || 0;
  const etag = `"v${version}"`;

  // Check if client has the same version
  if (req.headers["if-none-match"] === etag) {
    return res.status(304).end(); // Not Modified
  }

  // -------- L1 Cache --------
  const l1Data = l1Cache.get(cacheKey);
  if (l1Data) {
    return res.status(200).set("ETag", etag).json({ data: l1Data });
  }

  // -------- L2 Cache (Redis) --------
  const redisData = await redis.get(cacheKey);
  if (redisData) {
    const parsed = JSON.parse(redisData);
    l1Cache.set(cacheKey, parsed, { ttl: 60 * 1000 });
    return res.status(200).set("ETag", etag).json({ data: parsed });
  }

  // -------- DB Fallback --------
  const finalData = await Register.find({});
  
  // Save in cache
  await redis.set(cacheKey, JSON.stringify(finalData), "EX", 300); // 5 min
  l1Cache.set(cacheKey, finalData, { ttl: 60 * 1000 });

  return res.status(200).set("ETag", etag).json({ data: finalData });
});
