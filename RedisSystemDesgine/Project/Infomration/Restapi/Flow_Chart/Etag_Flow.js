                Request
                   │
                   ▼
             Build query
                   │
                   ▼
        SHA256(query parameters)
                   │
                   ▼
             Redis key
                   │
                   ▼
               Redis GET
              /         \
           MISS          HIT
            │             │
            ▼             ▼
         MongoDB       stored ETag
            │             │
            ▼             ▼
        data + ETag   Compare ETag
            │          /       \
            │       SAME       DIFFERENT
            │        │            │
            │        ▼            ▼
            │       304          200
            │                     │
            ▼                     ▼
         Redis SET             JSON