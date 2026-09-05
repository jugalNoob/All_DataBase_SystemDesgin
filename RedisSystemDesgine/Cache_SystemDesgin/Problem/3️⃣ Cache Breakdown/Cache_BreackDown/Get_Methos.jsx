
import { user as UserModel } from '../../model/order_Schema/user.js';
import { bloom } from '../bloomFliter/bloom.js';

import { getCache, setCache } from '../Get/GetRedis/getLayer.js'


export const getUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const cacheKey = `user:${userId}`;


    if (!bloom.mightContain(`email:${email}`)) {
  return res.status(404).json({ message: "User not found" });
}


if (!bloom.mightContain(`user:${userId}`)) {
  return res.status(404).json({ message: "User not found" });
}



   //I am use cache Jitter Very important -------------------->>
          const ttl = cacheTTL(60); // 60 seconds base TTL

          // const ttl = 300 + Math.floor(Math.random() * 60);
 // -------- Cache Check --------
const cached = await getCache(cacheKey);
if (cached) return  cached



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


       //I am use cache Jitter Very important -------------------->>
              const ttl = cacheTTL(60); // 60 seconds base TTL
    
              // const ttl = 300 + Math.floor(Math.random() * 60);
    await setCache(cacheKey, finalData, ttl);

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
