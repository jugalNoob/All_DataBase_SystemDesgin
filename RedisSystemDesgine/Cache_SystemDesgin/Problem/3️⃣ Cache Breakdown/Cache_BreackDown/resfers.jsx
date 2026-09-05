async function refreshUserCache(userId, cacheKey) {
  try {
    const freshUser = await user.findById(userId);

    if (!freshUser) return;

    await redisClient.set(cacheKey, JSON.stringify({
      data: freshUser,
      expiresAt: Date.now() + 60 * 1000
    }));

  } catch (err) {
    console.error("SWR refresh failed:", err);
  }
}
