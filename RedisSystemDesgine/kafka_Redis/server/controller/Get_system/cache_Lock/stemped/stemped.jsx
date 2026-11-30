
import crypto from 'node:crypto';
import redisClient from './config/redis/redis.js';

// Simulate a slow database query
async function getUserFromDB() {
  await new Promise(resolve => setTimeout(resolve, 2000));

  return {
    id: 123,
    name: 'Jugal',
    age: 25
  };
}

// Release a lock only if we still own it
const releaseLockScript = `
  if redis.call("GET", KEYS[1]) == ARGV[1] then
    return redis.call("DEL", KEYS[1])
  else
    return 0
  end
`;

app.get('/user', async (req, res) => {
  const cacheKey = 'user:123';
  const lockKey = 'lock:user:123';

  try {
    // 1. Check cache
    const cached = await redisClient.get(cacheKey);

    if (cached !== null) {
      console.log('CACHE HIT');
      return res.json(JSON.parse(cached));
    }

    // 2. Try to acquire the lock
    const token = crypto.randomUUID();

    const lock = await redisClient.set(
      lockKey,
      token,
      'EX',
      10,
      'NX'
    );

    if (lock === 'OK') {
      try {
        // 3. Check cache again after getting lock
        const cachedAgain = await redisClient.get(cacheKey);

        if (cachedAgain !== null) {
          return res.json(JSON.parse(cachedAgain));
        }

        // 4. Only lock owner fetches the data
        console.log('CACHE MISS: Fetching database');

        const user = await getUserFromDB();

        // 5. Save cache for 20 seconds
        await redisClient.set(
          cacheKey,
          JSON.stringify(user),
          'EX',
          20
        );

        return res.json(user);
      } finally {
        // 6. Release only our own lock
        await redisClient.eval(
          releaseLockScript,
          1,
          lockKey,
          token
        );
      }
    }

    // 7. Another request is rebuilding the cache.
    // Wait briefly and retry the cache.
    for (let i = 0; i < 20; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));

      const value = await redisClient.get(cacheKey);

      if (value !== null) {
        return res.json(JSON.parse(value));
      }
    }

    // Do not query the database here as a fallback,
    // because that could recreate the stampede.
    return res.status(503).json({
      message: 'Cache is being refreshed. Please retry.'
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Internal server error'
    });
  }
});
