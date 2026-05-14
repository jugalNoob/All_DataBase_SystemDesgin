const Redis = require('ioredis');
const redis = new Redis();   // auto connects

// Set hash
await redis.hset('post:500', 'title', 'My First Post', 'likes', 42, 'views', 1200);

// Or using object
await redis.hset('post:500', {
    title: 'My First Post',
    likes: 42,
    views: 1200
});

// Get all
const post = await redis.hgetall('post:500');
console.log(post);