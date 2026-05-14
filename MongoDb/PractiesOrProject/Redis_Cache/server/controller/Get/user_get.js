export const getUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const cacheKey = `user:${userId}`;

    // 1. Check cache
    const cachedUser = await redisClient.get(cacheKey);

    if (cachedUser) {
      const parsed = JSON.parse(cachedUser);

      const isStale = Date.now() > parsed.expiresAt;

      // 🟢 FRESH CACHE
      if (!isStale) {
        return res.json(parsed.data);
      } 

      // 🟡 STALE CACHE → return immediately (SWR magic)
      res.json(parsed.data);

      // 🔄 background refresh (DON'T WAIT)
      refreshUserCache(userId, cacheKey);

      return;
    }

    // 2. CACHE MISS → DB call
    const foundUser = await user.findById(userId);

    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // 3. Store in cache with soft expiry
    await redisClient.set(cacheKey, JSON.stringify({
      data: foundUser,
      expiresAt: Date.now() + 60 * 1000
    }));

    res.json(foundUser);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
