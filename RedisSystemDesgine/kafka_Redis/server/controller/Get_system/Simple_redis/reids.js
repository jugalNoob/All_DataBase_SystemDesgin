import crypto from 'node:crypto';
import  redisClient from 'redis'


app.get('/cache', async (req, res) => {
  try {
    const key = '123';


    let cached = await redisClient.get(key);

    if(cached){
        return req.json({JSON.stringify(cached)})
    }



      const obj = {
        name: 'jugal',
        age: 45,
        status: true
      };

      cached = JSON.stringify(obj);



      // Store data and ETag in Redis for 20 seconds
      await redisClient.setex(key, 20, cached);
   

      console.log('CACHE MISS');
   

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Internal server error'
    });
  }
});