                       CLIENT
                          │
                          ▼
                    Load Balancer
                          │
                          ▼
                 ┌─────────────────┐
                 │ Node.js API     │
                 └────────┬────────┘
                          │
                          ▼
                    Validation
                          │
                          ▼
                    Rate Limiter
                          │
                          ▼
                    Bloom Filter
                          │
                          ▼
                    Redis Cache
                          │
             ┌────────────┴────────────┐
             │                         │
          Simple write             Heavy work
             │                         │
             ▼                         ▼
         MongoDB                    Kafka
                                       │
                            ┌──────────┼──────────┐
                            ▼          ▼          ▼
                         Worker 1   Worker 2   Worker 3
                            │          │          │
                            └──────────┼──────────┘
                                       ▼
                                    Batching
                                       │
                                       ▼
                                  bulkWrite()
                                       │
                                       ▼
                              MongoDB Cluster
                                       │
                     ┌─────────────────┼─────────────────┐
                     ▼                 ▼                 ▼
                   Shard 1           Shard 2           Shard 3