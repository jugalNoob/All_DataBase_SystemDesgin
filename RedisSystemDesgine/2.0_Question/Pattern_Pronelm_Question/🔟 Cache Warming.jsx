| Question                   | Answer                                                                       |
| -------------------------- | ---------------------------------------------------------------------------- |
| **What is Cache Warming?** | Loading frequently needed data into cache before users request it.           |
| **Why use it?**            | To avoid initial cache misses and reduce database load.                      |
| **When can it happen?**    | Application startup, scheduled jobs, deployment, or before expected traffic. |


Cron / Worker
     │
     ▼
Database
     │
     ▼
Redis
     │
     ▼
Users get Cache HIT