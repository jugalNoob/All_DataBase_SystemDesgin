Attacker / Client
       │
       ▼
GET /user/999999999
       │
       ▼
Redis MISS
       │
       ▼
MongoDB MISS
       │
       ▼
Again same request
       │
       ▼
Redis MISS
       │
       ▼
MongoDB MISS
       │
       ▼
🔥 DB overload




                    Client
                       │
                       ▼
                Rate Limiter
                       │
                       ▼
                Input Validation
                       │
                       ▼
                  Bloom Filter
                       │
                 ┌─────┴─────┐
                 │           │
                NO          YES
                 │           │
                404          ▼
                         Redis
                           │
                    ┌──────┴──────┐
                    │             │
                   HIT           MISS
                    │             │
                    ▼             ▼
                 Return       DB / Lock
                                  │
                             ┌────┴────┐
                             │         │
                          Found    Not Found
                             │         │
                             ▼         ▼
                           Redis    Negative
                                    Cache

                                    