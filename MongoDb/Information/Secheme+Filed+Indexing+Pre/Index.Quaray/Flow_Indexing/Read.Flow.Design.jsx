⚡ 2. READ FLOW (USING INDEX)
            ┌──────────────┐
            │  Client API   │
            └──────┬───────┘
                   │ GET /users?email=x
                   ▼
        ┌──────────────────────┐
        │   MongoDB Query      │
        │     Planner          │
        └────────┬─────────────┘
                 │
         checks index?
                 │ YES
                 ▼
        ┌──────────────────────┐
        │     IXSCAN           │
        │   (B-Tree Search)    │
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │  Get Document ID     │
        │  (Pointer Lookup)    │
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │  Fetch from Storage  │
        └────────┬─────────────┘
                 │
                 ▼
           ✔ RESPONSE RETURNED