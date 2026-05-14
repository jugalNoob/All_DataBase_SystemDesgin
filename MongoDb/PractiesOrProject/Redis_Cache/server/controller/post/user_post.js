import { user } from '../../model/order_Schema/user.js';
import { redisClient } from '../../config/redis.js';

export const createUser = async (req, res) => {
  try {
    const { name, email, age, country } = req.body;


let payload={
  name,email,age,country
}
    
     // 2️⃣ Increment version (used for cache key)
    const version = await redisClient.incr("students:version");
    const cacheKey = `students:list:v${version}:page:1`;

    
   // 4️⃣ Write to L1 cache
    l1Cache.set(cacheKey, [payload]);


    // 3️⃣ Write to L2 Redis
    await redisClient.set(cacheKey, JSON.stringify([payload]), "EX", 60);


    // 1. Save to DB
    const newUser = await user.create({ name, email, age, country });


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