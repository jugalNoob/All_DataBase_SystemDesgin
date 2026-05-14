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
