What you're describing is called background refresh (also known as stale-while-revalidate).

The idea is:

✅ If cache exists → return it immediately (fast response).
✅ At the same time, refresh the cache in the background.
✅ The user doesn't wait for MongoDB.
Flow
Client
   │
GET /users
   │
   ▼
Check Redis
   │
┌───────────────┐
│ Cache exists? │
└──────┬────────┘
       │
 Yes   │   No
       ▼
Return cache
       │
       ├──────────────► Background Task
       │                 │
       │                 ▼
       │           Read MongoDB
       │                 │
       │                 ▼
       │           Update Redis
       │
       ▼
     Client gets response immediately
Simple Example
async function refreshUsersCache() {
    const users = await Student.find();

    await redis.setEx(
        "mainusers",
        60,
        JSON.stringify(users)
    );

    console.log("Cache refreshed");
}

Route:

app.get("/users", async (req, res) => {

    const key = "mainusers";

    const cache = await redis.get(key);

    if (cache) {

        // Refresh in background
        refreshUsersCache().catch(console.error);

        return res.json(JSON.parse(cache));
    }

    const users = await Student.find();

    await redis.setEx(
        key,
        60,
        JSON.stringify(users)
    );

    return res.json(users);

});
What happens?

First request

Redis ❌

↓

MongoDB

↓

Save Redis

↓

Return data

Second request

Redis ✅

↓

Return cached data immediately

↓

Background refresh starts

↓

MongoDB

↓

Redis updated

The user gets the response quickly while Redis is refreshed for the next request.

Better approach (refresh only when cache is almost expired)

Refreshing on every request can overload MongoDB if you have many users.

A better strategy:

Cache lifetime = 60 seconds.
When only 10 seconds remain, start a background refresh.
Otherwise, just return the cached value.

This reduces unnecessary database queries.