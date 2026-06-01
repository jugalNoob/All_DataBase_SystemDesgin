2. Event-Based Invalidation

Most common in real applications.

When DB changes:

Update DB
    │
    ▼
Delete Cache


:-::::::::::

Example

User updates profile.

PUT /user/101

Flow:

MongoDB Update
      │
      ▼
Redis DEL user:101

Next read:

Redis MISS
    │
    ▼
MongoDB
    │
    ▼
Redis SET

Code

await User.updateOne(
  {_id:id},
  data
);

await redis.del(`user:${id}`);
Use Cases

✅ User Profile

✅ Product Details

✅ Order Details

✅ Inventory