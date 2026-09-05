This is much stronger than simply:

if (!data) {
    redis.set(key, []);
}




. Input Validation — First Layer

Don't allow obviously invalid IDs to reach Redis/DB.

app.get("/users/:id", async (req, res) => {

    const { id } = req.params;

    if (!/^[0-9]+$/.test(id)) {
        return res.status(400).json({
            message: "Invalid user ID"
        });
    }

    // Continue...
});

For MongoDB ObjectId:

if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
        message: "Invalid ID"
    });
}
Why?

If someone sends:

/user/abc
/user/xyz
/user/hello
/user/!!!!!!!!

don't even query Redis or MongoDB.

Invalid request
      ↓
400
      ↓
STOP

This is the cheapest protection.

2. Bloom Filter — My favorite for huge systems

For very large datasets, I would consider a Bloom Filter.

Suppose your database has:

User IDs:

1
2
3
4
5
...
10 million

Bloom Filter contains information about which IDs may exist.

Request:

/user/999999999999

Bloom Filter:

Does it possibly exist?

NO ❌

Stop immediately.

Request
   ↓
Bloom Filter
   ↓
NO
   ↓
404

No Redis.

No MongoDB.

This can protect your database from massive random-ID attacks.

Important Bloom Filter property

Bloom filters can have false positives:

Bloom says YES
     ↓
Maybe exists
     ↓
Check Redis
     ↓
Check DB

But normally they don't have false negatives when correctly maintained:

Bloom says NO
     ↓
Definitely doesn't exist

That's why they are useful for cache penetration.

3. Negative Cache — But use a marker, not necessarily []

You specifically said:

don't just store empty array

I agree.

For a single object, don't do:

redis.set("user:999", "[]");

Use a special marker:

const NOT_FOUND = "__NOT_FOUND__";

Example:

const key = `user:${id}`;

const cached = await redis.get(key);

if (cached === "__NOT_FOUND__") {
    return res.status(404).json({
        message: "User not found"
    });
}

if (cached) {
    return res.json(JSON.parse(cached));
}

const user = await User.findById(id);

if (!user) {

    await redis.set(
        key,
        "__NOT_FOUND__",
        "EX",
        10
    );

    return res.status(404).json({
        message: "User not found"
    });
}

await redis.set(
    key,
    JSON.stringify(user),
    "EX",
    300
);

return res.json(user);

Now:

First request

Redis MISS
   ↓
MongoDB MISS
   ↓
Redis = __NOT_FOUND__

Next requests:

Redis HIT
   ↓
__NOT_FOUND__
   ↓
404

Database isn't touched.

4. Rate Limiting — Very important

Imagine someone does:

/user/100000001
/user/100000002
/user/100000003
/user/100000004
...

Negative caching won't help much because every ID is different.

This is where rate limiting becomes important.

Client IP
   ↓
Rate Limiter
   ↓
100 requests/min
   ↓
Allowed

After limit:

429 Too Many Requests

For example:

if (requests > 100) {
    return res.status(429).json({
        message: "Too many requests"
    });
}

In production, use Redis-based rate limiting rather than an in-memory counter when you have multiple Node.js servers.

5. Maximum ID / Query Constraints

If your IDs are numeric and your application has:

Users = 10 million

and somebody requests:

/user/999999999999999999

you can reject it based on your domain rules.

const id = Number(req.params.id);

if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
        message: "Invalid ID"
    });
}

This is another cheap protection.

6. Authentication / Authorization

Sometimes the best solution isn't a cache solution.

Suppose the endpoint is:

GET /users/:id/private-data

Don't let unauthenticated users query arbitrary IDs.

Request
   ↓
Authentication
   ↓
Authorization
   ↓
Cache
   ↓
DB

For example:

if (!req.user) {
    return res.status(401).json({
        message: "Unauthorized"
    });
}

This can prevent attackers from generating massive arbitrary-ID traffic.

7. Request Coalescing

There is another situation:

1000 requests
    ↓
user:999
    ↓
Cache MISS

You don't want:

1000 DB queries

Instead:

1000 requests
     ↓
One DB request
     ↓
Share result

Conceptually:

if (inFlight.has(key)) {
    return inFlight.get(key);
}

const promise = fetchFromDatabase(id);

inFlight.set(key, promise);

try {
    return await promise;
} finally {
    inFlight.delete(key);
}

This is called in-flight request deduplication/request coalescing.

8. Distributed Lock for Multiple Node.js Servers

The previous technique works inside one Node.js process.

But imagine:

Node Server 1
Node Server 2
Node Server 3
Node Server 4

All receive:

user:999

Each server could query MongoDB.

For multiple servers:

             Redis Lock
                 │
       ┌─────────┼─────────┐
       │         │         │
    Server1   Server2   Server3
       │
       ▼
      DB

Only one server performs the expensive operatio