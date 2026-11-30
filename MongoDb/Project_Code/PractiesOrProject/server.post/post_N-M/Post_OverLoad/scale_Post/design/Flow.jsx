POST /posts
       │
       ▼
   Validation
       │
       ▼
   Bloom Filter
       │
       ▼
   Application
       │
       ├──────────────┐
       ▼              ▼
   MongoDB         Kafka/Queue
       │              │
       ▼              ▼
   Posts DB      Async Processing
                      │
              ┌───────┼────────┐
              ▼       ▼        ▼
           Likes    Feed    Notifications




                               API
                     │
                     ▼
                 Validation
                     │
                     ▼
                Rate Limit
                     │
                     ▼
                  Kafka
                     │
             ┌───────┴────────┐
             │                │
             ▼                ▼
         Consumer 1       Consumer 2
             │                │
             └───────┬────────┘
                     ▼
                  Batch
                     │
                     ▼
                bulkWrite()
                     │
                     ▼
                  MongoDB