🔟 Cache Aside Pattern

Most common caching pattern.

Flow
1. Check Redis
2. If miss → DB query
3. Store in Redis
4. Return data

Example:

const cached = await redis.get("user:1");

if (cached) {
   return JSON.parse(cached);
}

const user = await User.findById(1);

await redis.set("user:1", JSON.stringify(user));

return user;