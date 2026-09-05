Read-Through Cache

Read-Through means the application asks the cache for data, and the cache is responsible for fetching the data from the database when the data is missing.

The key difference from Cache-Aside is who talks to the database.

Cache-Aside
Application
   │
   ├──► Redis
   │      │
   │     MISS
   │      │
   └──► Database
          │
          ▼
        Redis

Your application handles the cache miss and DB query.

Read-Through
Application
      │
      ▼
   Cache
      │
     MISS
      │
      ▼
   Database
      │
      ▼
   Cache
      │
      ▼
 Application

The cache layer handles the cache miss and loads the data from the database.

Simple example

Suppose:

GET /users/10
First request
Node.js
   │
   ▼
Cache
   │
   │ MISS
   ▼
Database
   │
   ▼
Cache ← stores user 10
   │
   ▼
Node.js
Second request
Node.js
   │
   ▼
Cache
   │
   │ HIT ✅
   ▼
User 10

The second request doesn't touch the database.

How does it solve cache misses?

The important idea is:

Cache MISS
    ↓
Cache automatically loads DB data
    ↓
Stores result in cache
    ↓
Returns result

So your application code can be very simple:

const user = await cache.get("user:10");

return user;

You don't write:

const user = await redis.get("user:10");

if (!user) {
    const data = await db.findUser(10);

    await redis.set(
        "user:10",
        JSON.stringify(data)
    );

    return data;
}

return JSON.parse(user);

That second approach is Cache-Aside.

Who does what?
Responsibility	Cache-Aside	Read-Through
Application checks cache	✅	Usually cache abstraction handles it
Application queries DB on miss	✅	❌
Cache queries DB	❌	✅
Cache automatically populates itself	❌	✅
Application code	More logic	Simpler
Common with Redis directly	Very common	Usually needs a caching layer/library
Node.js conceptual implementation

Redis itself does not automatically know how to query your MongoDB/PostgreSQL database.

You would normally create a cache layer:

class UserCache {

    async getUser(id) {

        const key = `user:${id}`;

        // 1. Check Redis
        const cached = await redis.get(key);

        if (cached) {
            return JSON.parse(cached);
        }

        // 2. Cache miss → DB
        const user = await User.findById(id);

        // 3. Store in cache
        await redis.set(
            key,
            JSON.stringify(user),
            "EX",
            60
        );

        return user;
    }
}

Then your controller:

const user = await userCache.getUser(id);

res.json(user);

The controller doesn't care whether the data came from Redis or MongoDB.

Why use Read-Through?

It is useful when you want to centralize caching logic.

Instead of every controller doing:

check Redis
↓
miss?
↓
query DB
↓
update Redis

you create one caching layer:

Controller
    ↓
Cache Service
    ↓
Redis
    ↓
DB on miss

This reduces duplicated cache code.

But there is an important interview point

Read-Through does NOT automatically solve every cache problem.

For example, if 10,000 requests arrive when the same key is missing:

10,000 requests
      ↓
   Cache MISS
      ↓
10,000 DB queries 💥

You can still get a Thundering Herd / Cache Stampede.

So you can combine Read-Through with:

Read-Through
     +
Distributed Lock
     +
SWR
     +
Jitter
     +
Cache Warming

Then:

10,000 requests
       ↓
 Read-Through
       ↓
   Cache MISS
       ↓
 Distributed Lock
       ↓
 Only 1 request → DB
       ↓
      Redis
       ↓
 Other requests → Cache
Easy interview answer

Read-Through Cache is a caching pattern where the application reads through a cache, and when the requested data is missing, the cache layer fetches it from the database, stores it, and returns it to the application. It simplifies application code, but for high traffic it should be combined with mechanisms such as distributed locking or request coalescing to prevent cache stampedes.