import { user } from '../../model/order_Schema/user.js';
import { redisClient } from '../../config/redis.js';

export const createUser = async (req, res) => {
  try {
    const { name, email, age, country } = req.body;

    // 1. Save to DB
    const newUser = await user.create({ name, email, age, country });

    // 2. Cache with unique key
    const cacheKey = `user:${newUser._id}`;


    // can i asked this cache through

    try {
  await redisClient.set(cacheKey, JSON.stringify(newUser), { EX: 60 });
} catch (err) {
  console.error("Redis error:", err.message);
}


try {
  await redisClient.del(`user:${userId}`);
await redisClient.del(`user:email:${email}`);

} catch (error) {
  console.log(error)
}




    res.json(newUser);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



//     Single Object → Write-through ✅
// Search API → Cache-aside + TTL ✅
// Heavy scale → Add invalidation + locks

// 🚀 Interview-Level Answer

// If interviewer asks:

// 👉 “What caching strategy are you using?”

// You say:

// For single-entity APIs, I use a write-through style approach where after writing to DB, I immediately update Redis.

// For read-heavy APIs, I use cache-aside.

// For search APIs, I avoid write-through and rely on TTL-based caching due to high ke

//     Single Object → Write-through ✅
// Search API → Cache-aside + TTL ✅
// Heavy scale → Add invalidation + locks

// 🚀 Interview-Level Answer

// If interviewer asks:

// 👉 “What caching strategy are you using?”

// You say:

// For single-entity APIs, I use a write-through style approach where after writing to DB, I immediately update Redis.

// For read-heavy APIs, I use cache-aside.

// For search APIs, I avoid write-through and rely on TTL-based caching due to high ke