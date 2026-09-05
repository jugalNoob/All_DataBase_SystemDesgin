| Question                              | Answer                                                                                 |
| ------------------------------------- | -------------------------------------------------------------------------------------- |
| **What is Cache Invalidation?**       | Removing or updating cached data when the underlying database data changes.            |
| **Why is it necessary?**              | Otherwise users may receive stale data.                                                |
| **Common methods?**                   | Delete cache, update cache, TTL expiration, versioned keys, event-driven invalidation. |
| **Which is safer: update or delete?** | Deleting the cache is often simpler; the next read can rebuild it from the database.   |
UPDATE users
     │
     ▼
Database
     │
     ▼
DEL user:123
     │
     ▼
Next GET
     │
     ▼
DB → Redis