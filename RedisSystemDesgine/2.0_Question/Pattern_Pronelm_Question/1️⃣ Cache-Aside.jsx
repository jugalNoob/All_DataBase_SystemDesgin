| Question                                              | Answer                                                                                                                                                                       |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **What is Cache-Aside?**                              | Cache-Aside is a caching pattern where the **application checks the cache first**, and if data is missing, it fetches the data from the database and stores it in the cache. |
| **What happens on a cache hit?**                      | Application gets the data directly from Redis/cache, so the database is not queried.                                                                                         |
| **What happens on a cache miss?**                     | Application queries the database, gets the result, stores it in Redis, and returns it to the client.                                                                         |
| **Who controls the cache?**                           | The **application** controls reading, writing, and invalidating the cache.                                                                                                   |
| **Is Redis automatically connected to the database?** | No. Your application sits between Redis and the database and controls the flow.                                                                                              |
| **Why is Cache-Aside popular?**                       | It is simple, flexible, and works well when most reads are repeated.                                                                                                         |
| **What is the main disadvantage?**                    | The first request after cache expiration/miss must access the database, causing higher latency.                                                                              |
| **Where is Cache-Aside useful?**                      | User profiles, products, configuration, posts, API responses, and other frequently read data.                                                                                |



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


