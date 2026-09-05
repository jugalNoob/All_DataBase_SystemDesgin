| Question                   | Answer                                                                            |
| -------------------------- | --------------------------------------------------------------------------------- |
| **What is Write-Through?** | Application writes data to the cache and database as part of the write operation. |
| **Main advantage?**        | Cache is kept up to date immediately after a successful write.                    |
| **Main disadvantage?**     | Writes can have higher latency because multiple systems must participate.         |




Client
  │
  ▼
Application
  │
  ├──► Redis
  │
  └──► Database