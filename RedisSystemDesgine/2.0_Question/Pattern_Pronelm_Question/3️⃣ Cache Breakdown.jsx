| Question                     | Answer                                                                                                    |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| **What is Cache Breakdown?** | A very popular cache key expires, and many requests suddenly try to load the same data from the database. |
| **Example?**                 | A product page has 100,000 requests/minute and its Redis key expires.                                     |
| **Main danger?**             | Database overload.                                                                                        |
| **Main solutions?**          | Distributed lock, SWR, background refresh, and jitter.                                                    |
Popular Key
    │
    ▼
TTL expires
    │
    ▼
100,000 requests
    │
    ▼
Database 💥