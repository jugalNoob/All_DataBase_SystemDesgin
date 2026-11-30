import express from 'express';
import redisClient from './config/redis/redis.js';
import crypto from 'node:crypto';
const app = express();

app.get('/publish', async (req, res) => {
  const object = {
    name: 'jugalk',
    age: 45
  };

  const send = await redisClient.publish(
    'pub',
    JSON.stringify(object)
  );

  res.json({
    message: 'Published',
    subscribers: send
  });
});




async function  queu(params) {
    let count=0
      const object = {
    name: 'jugalk',
    age: 45,
    count:3
  };


  let sendqueu=await redisClient.lpush('push' , JSON.stringify(object))

  console.log(sendqueu)


}
// queu()


// etag  :::::::::::::::::::::::::::::::::::


app.get('/etag', async (req, res) => {
  try {
    const obj = {
      name: 'jugal',
      age: 45,
      status: true
    };

    // Generate a stable ETag from the response data
    const token = crypto
      .createHash('sha256')
      .update(JSON.stringify(obj))
      .digest('hex');

    const etag = `"${token}"`;

    // Check the client's cached ETag
    const clientEtag = req.get('If-None-Match');

    if (clientEtag === etag) {

        console.log('etag Important ')
      return res.status(304).end();
    }

    // Send ETag with the response
    res.set('ETag', etag);

    return res.status(200).json(obj);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Internal server error'
    });
  }
});




// etages ::::::::::::::::::::::::::::::::::::::::::::::::::



app.get('/cache', async (req, res) => {
  try {
    const key = '123';

    // 1. Check Redis cache
    const get = await redisClient.get(key);

    if (get) {
      const values = JSON.parse(get);

      console.log('Cache HIT:', values);

      return res.status(200).json(values);
    }

    // 2. Cache MISS: create data
    const obj = {
      name: 'jugal',
      age: 45,
      status: true
    };

    // 3. Store data for 20 seconds
    await redisClient.setex(
      key,
      20,
      JSON.stringify(obj)
    );

    console.log('Cache MISS: Data stored in Redis');

    // 4. Return data
    return res.status(200).json(obj);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Internal server error'
    });
  }
});






app.listen(9000, () => {
  console.log('Server running on port 9000');
});