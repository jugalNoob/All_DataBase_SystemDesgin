worker.js
   │
   └── getAndCreate()
            │
            ▼
       while(true)
            │
            ▼
       Redis RPOP
            │
       ┌────┴────┐
       │         │
      data     no data
       │         │
       ▼         ▼
    MongoDB    wait 1 sec
       │         │
       └─────────┘