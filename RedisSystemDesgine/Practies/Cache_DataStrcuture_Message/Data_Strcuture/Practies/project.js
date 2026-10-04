const window = 1; // seconds
const limit = 5;
async function test() {
    const key = "jugal";
    const count = await redis.incr(key);
    if (count === 1) {
        await redis.expire(key, window);
    }
    if (count > limit) {
        return "Rate limit exceeded";
    }
    return "Allowed";
}