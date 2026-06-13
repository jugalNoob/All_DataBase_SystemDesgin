❌ 3. READ FLOW (WITHOUT INDEX)
            ┌──────────────┐
            │  Client API   │
            └──────┬───────┘
                   ▼
        ┌──────────────────────┐
        │   MongoDB Query      │
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │   COLLSCAN           │
        │ (Scan ALL docs)      │
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │ Filter each document │
        └────────┬─────────────┘
                 │
                 ▼
           ❌ SLOW RESPONSE