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



::::::::::::------------------------------------------>>>


export const getUsers = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;

    // 1. Get version
    const version = await redisClient.get("students:version") || 1;

    const cacheKey = `students:list:v${version}:page:${page}`;

    // 2. Check cache
    const cached = await redisClient.get(cacheKey);

    if (cached) {
      return res.json(JSON.parse(cached));
    }

    // 3. Fetch from DB
    const users = await user.find()
      .skip((page - 1) * 10)
      .limit(10);

    // 4. Store in cache
    await redisClient.set(cacheKey, JSON.stringify(users), { EX: 60 });

    res.json(users);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
