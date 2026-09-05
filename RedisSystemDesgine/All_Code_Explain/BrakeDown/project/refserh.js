// refreshUserCache.js

export async function refreshUserCache(userId, cacheKey) {
  try {
    const freshUser = await User.findById(userId);

    if (!freshUser) return;

    await redisClient.set(
      cacheKey,
      JSON.stringify({
        data: freshUser,
        expiresAt: Date.now() + 60 * 1000
      })
    );

  } catch (error) {
    console.error("SWR refresh failed:", error);
  }
}