5️⃣ Thundering Herd / Cache Stampede

| Question                               | Answer                                                                                                                                                                                  |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **What is Thundering Herd?**           | Many requests simultaneously perform the same expensive operation after a cache miss or service recovery.                                                                               |
| **Is it the same as Cache Breakdown?** | They are closely related, but Thundering Herd describes the **many simultaneous requests**, while Breakdown commonly describes the **popular cache key expiration** that triggers them. |
| **Best solution?**                     | Request coalescing/in-flight deduplication, distributed locks, SWR, and background refresh.                                                                                             |


10,000 requests
      │
      ▼
 Cache MISS
      │
      ├──► DB ❌
      ├──► DB ❌
      ├──► DB ❌
      └──► DB ❌

       💥

With a lock:

10,000 requests
      │
      ▼
   Cache MISS
      │
      ▼
  One request ──► DB
      │
      ▼
    Redis
      │
      ▼
Other 9,999 requests
      │
      ▼
   Redis HIT

   