Client
  │
  ▼
Redis
  │
  │ immediate response
  ▼
Client

Redis
  │
  ▼
Queue / Worker
  │
  ▼
Database
🔥 Final interview map

You can remember all 16 like this:

                 CACHE SYSTEM
                      │
       ┌──────────────┼──────────────┐
       │              │              │
     READ           PROBLEMS        WRITE
       │              │              │
 Cache-Aside      Penetration     Write-Through
 L1 + L2          Breakdown       Write-Behind
 HTTP + ETag      Avalanche
                  Thundering Herd
                  Hot Key
       │
       ├── SWR
       ├── Cache Warming
       ├── Invalidation
       ├── Distributed Lock
       ├── Eviction
       └── Consistency

This is the right level for you now: learn each topic → implement it in Node.js + Redis → understand failure scenarios → then combine them into one production cache architecture. Don't add more cache theory until you can comfortably design that system.