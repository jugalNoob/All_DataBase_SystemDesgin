One important point

Write-Around does not mean "never use Redis."

It means:

WRITE → skip cache
READ  → cache can still be used

So a common combination is:

             WRITE
               │
               ▼
            MongoDB
               
               
             READ
               │
               ▼
             Redis
             /   \
           HIT   MISS
            │      │
            │      ▼
            │   MongoDB
            │      │
            │      ▼
            │    Redis
            │
            ▼
         Response

That combination is commonly called Cache-Aside + Write-Around.