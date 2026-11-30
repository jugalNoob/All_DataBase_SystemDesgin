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