1. Cache Aside (Lazy Loading)

Most common pattern.

Flow


User
 │
 ▼
Redis
 │
 ▼ (MISS)


MongoDB
 │
 ▼
Redis SET
 │
 ▼
Return Data


Code
async function getUser(id) {

    let user = await redis.get(`user:${id}`);

    if (user) {
        return JSON.parse(user);
    }

    user = await User.findById(id);

    await redis.set(
        `user:${id}`,
        JSON.stringify(user),
        "EX",
        300
    );

    return user;
}
Real Example
Instagram Profile
Amazon Product
User Dashboard
Blog Article

Lots of reads, fewer writes.

Advantages

Simple

Cheap

Most Popular

Problems

Cache Miss

Stale Data

Cache Breakdown