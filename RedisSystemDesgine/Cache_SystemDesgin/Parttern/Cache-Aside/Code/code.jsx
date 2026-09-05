

Basic flow
Client
   │
   ▼
Node.js API
   │
   ▼
Redis?
 ┌─┴───────┐
 │         │
 HIT      MISS
 │         │
 ▼         ▼
Return    Database
data        │
            ▼
          Redis
            │
            ▼
          Return
Example
const cached = await redis.get(`user:${id}`);

if (cached) {
    return JSON.parse(cached);
}

const user = await User.findById(id);

await redis.set(
    `user:${id}`,
    JSON.stringify(user),
    "EX",
    60
);

return user;
Interview question

Q: Why don't we simply store everything in Redis?

A: Because Redis is usually limited by memory and is not the primary durable database. We cache frequently accessed data in Redis while keeping the database as the source of truth.