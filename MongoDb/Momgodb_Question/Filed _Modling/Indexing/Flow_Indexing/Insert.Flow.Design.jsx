            ┌──────────────┐
            │  Client API   │
            └──────┬───────┘
                   │  POST /users
                   ▼
        ┌──────────────────────┐
        │   MongoDB Server     │
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │  Validation Layer    │
        │ (schema, unique)     │
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │ Write-Ahead Log (WAL)│
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │  Main Collection     │
        │   (BSON Document)    │
        └────────┬─────────────┘
                 │
                 ▼
   ┌────────────────────────────────┐
   │        INDEX UPDATE FLOW       │
   │  email → B-Tree insert        │
   │  country+age → B-Tree insert  │
   │  date → B-Tree insert         │
   └──────────────┬─────────────────┘
                  │
                  ▼
        ┌──────────────────────┐
        │   WiredTiger Cache   │
        │   (RAM + Disk sync)  │
        └────────┬─────────────┘
                 │
                 ▼
           ✔ INSERT DONE


           