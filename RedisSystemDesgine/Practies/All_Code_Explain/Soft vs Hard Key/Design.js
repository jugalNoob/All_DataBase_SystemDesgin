                   Request
                      │
                      ▼
                  Redis GET
                      │
             ┌────────┴────────┐
             │                 │
           MISS               HIT
             │                 │
             │           Check Soft TTL
             │                 │
             │        ┌────────┴────────┐
             │        │                 │
             │     Fresh             Soft expired
             │        │                 │
             │        ▼                 ▼
             │    Return cache     Return old cache
             │                          │
             │                     Background
             │                      refresh
             │                          │
             │                       Lock
             │                          │
             │                       MongoDB
             │                          │
             │                       Redis SET
             │
             ▼
           Lock
             │
             ▼
          MongoDB
             │
             ▼
      Soft TTL + Hard TTL
             │
             ▼
           Redis