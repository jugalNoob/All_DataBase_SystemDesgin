| Question                       | Answer                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| **What is Cache Penetration?** | A request asks for data that **does not exist in the database**, so both cache and database miss repeatedly. |
| **Why is it dangerous?**       | Attackers or repeated requests can continuously bypass the cache and overload the database.                  |
| **Example?**                   | Requesting `user:999999999` when that user doesn't exist.                                                    |
| **Main solution?**             | Negative caching, Bloom filters, input validation, and rate limiting.                                        |
| **What is negative caching?**  | Store a short-lived "not found" result in Redis so repeated requests don't hit the database.                 |


Request
   │
   ▼
Redis MISS
   │
   ▼
DB MISS ❌
   │
   ▼
Cache "NOT_FOUND"
   │
   ▼
Next request
   │
   ▼
Redis HIT


