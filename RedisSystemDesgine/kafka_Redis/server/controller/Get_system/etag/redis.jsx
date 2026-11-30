import crypto from 'node:crypto';

app.get('/cache', async (req, res) => {
  try {
    const key = '123';
    const etagKey = `etag:${key}`;

    let cached = await redisClient.get(key);
    let etag = await redisClient.get(etagKey);

    if (!cached) {
      const obj = {
        name: 'jugal',
        age: 45,
        status: true
      };

      cached = JSON.stringify(obj);

      // Generate ETag once when caching the data
      etag = `"${crypto.randomUUID()}"`;

      // Store data and ETag in Redis for 20 seconds
      await redisClient.setex(key, 20, cached);
      await redisClient.setex(etagKey, 20, etag);

      console.log('CACHE MISS');
    } else {
      console.log('CACHE HIT');
    }

    // Compare client ETag with Redis ETag
    const clientEtag = req.get('If-None-Match');

    res.set('ETag', etag);

    if (clientEtag === etag) {
      return res.status(304).end();
    }

    return res.status(200).json(JSON.parse(cached));

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Internal server error'
    });
  }
});