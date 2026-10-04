| Question                                | Answer                                                                                                          |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **What is Cache Avalanche?**            | Many cache keys expire at approximately the same time, causing a huge number of requests to reach the database. |
| **How is it different from Breakdown?** | Breakdown usually focuses on **one very popular key**; avalanche involves **many keys** expiring together.      |
| **Main solutions?**                     | Random TTL/jitter, cache warming, SWR, and staggered expiration.                                                |


User ──┐
Product ─┤
Orders ──┤──► All expire
Posts ───┤
Config ──┘
          │
          ▼
       Database
          💥


          