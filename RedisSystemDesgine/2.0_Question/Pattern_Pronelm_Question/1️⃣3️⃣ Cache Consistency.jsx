| Question                                 | Answer                                                                                           |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **What is Cache Consistency?**           | Keeping cached data sufficiently synchronized with the source-of-truth database.                 |
| **Why is it difficult?**                 | DB and Redis are separate systems, so an update can succeed in one and fail in the other.        |
| **Common solutions?**                    | Cache invalidation, write-through, TTL, outbox/event-driven invalidation, versioning.            |
| **Is cache always strongly consistent?** | No. Many systems intentionally use eventual consistency to improve performance and availability. |
Database = Source of Truth

Redis = Fast Copy