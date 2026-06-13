Simple Node.js Code
import redis from './redis.js';

const rateLimit = async (req, res, next) => {
  const userId = req.ip; // or req.user.id

  const key = `rate:${userId}`;

  const count = await redis.incr(key);

  if (count === 1) {
    await redis.expire(key, 60);
  }

  if (count > 5) {
    return res.status(429).json({
      message: 'Too many requests'
    });
  }

  next();
};

export default rateLimit;
How It Works
First Request
await redis.incr(key);

Redis:

rate:1.1.1.1 = 1

Set expiry:

await redis.expire(key, 60);

Redis:

rate:1.1.1.1
TTL = 60 seconds
Second Request
rate:1.1.1.1 = 2
Fifth Request
rate:1.1.1.1 = 5

Allowed.

Sixth Request
rate:1.1.1.1 = 6

Blocked:

return res.status(429).json({
  message: 'Too many requests'
});
Express Usage
import express from 'express';
import rateLimit from './middleware/rateLimit.js';

const app = express();

app.use(rateLimit);

app.get('/students', (req, res) => {
  res.json({ message: 'success' });
});
Redis Data
rate:192.168.1.1 => 3
rate:192.168.1.2 => 5
rate:192.168.1.3 => 1

Each user/IP has its own counter.

Interview Explanation

Why Redis instead of a variable?

Bad:

let count = 0;

Problems:

Resets when server restarts
Doesn't work across multiple Node.js instances

Good:

await redis.incr(key);

Benefits:

Shared across servers
Very fast (in-memory)
Automatic expiry
Works in distributed systems
Company-Scale Flow
User
  |
Load Balancer
  |
Node.js Server 1
Node.js Server 2
Node.js Server 3
  |
Redis
  |
Rate Limit Counter

All servers use the same Redis counter, so the limit is enforced consistently across the whole system. This is why Redis is widely used for rate limiting in production systems.