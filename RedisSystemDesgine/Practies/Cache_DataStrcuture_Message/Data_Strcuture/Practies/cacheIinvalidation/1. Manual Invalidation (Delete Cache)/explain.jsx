1. Manual Invalidation (Delete Cache)

Delete the cache whenever data changes.

await redis.del("students");

Flow:

POST /students
      │
      ▼
MongoDB Updated
      │
      ▼
Delete Redis Cache
      │
      ▼
Next GET → DB → Redis

✅ Most common approach.