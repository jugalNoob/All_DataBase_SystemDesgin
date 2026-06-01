2. Write Through

When writing, update DB and cache together.

Flow
User
 │
 ▼
Write
 │
 ├──► Redis
 │
 └──► MongoDB
Code
async function updateUser(id, data) {

    await User.updateOne(
        { _id: id },
        data
    );

    await redis.set(
        `user:${id}`,
        JSON.stringify(data)
    );
}
Real Example
User Profile
Settings
Product Catalog

Need cache always fresh.

Advantages
Fresh Cache
Fast Reads
Disadvantage

Every write updates cache.

Write Slower