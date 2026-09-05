const LIMIT = 5;
const WINDOW = 10; // seconds

async function redisRateLimit(userId) {

    const key = `rate_limit:${userId}`;

    const count = await redis.incr(key);

    if (count === 1) {
        await redis.expire(key, WINDOW);
    }

    if (count > LIMIT) {
        console.log("❌ Too Many Requests");
        return;
    }

    console.log("✅ Request Allowed", count);
}




const LIMIT = 100;
const WINDOW = 60;

async function rateLimiter(req, res, next) {

    const key = `rate_limit:${req.ip}`;

    const count = await redis.incr(key);

    if (count === 1) {
        await redis.expire(key, WINDOW);
    }

    if (count > LIMIT) {
        return res.status(429).json({
            success: false,
            message: "Too Many Requests"
        });
    }

    next();
}




const WINDOW = 10; // seconds


function redisratelimit(){

    let key=12345

    let count=redis.incr(key)


if (count === 1) {

     await redis.expire(key, WINDOW);

}


    if(count >= 3){

        return 'over count'
    }


    console.log(count)
}




Easy analogy ⏰

Think of expire() like setting an alarm.

First request
      │
      ▼
Start a 10-second timer
      │
      ▼
Counter increases as requests come in
      │
      ▼
10 seconds later
      │
      ▼
Redis automatically deletes the counter
Memory trick
INCR → Increase the counter
EXPIRE → Start a countdown
WINDOW → How long the counter should live (e.g., 10 seconds, 1 minute, etc.)

So yes—W