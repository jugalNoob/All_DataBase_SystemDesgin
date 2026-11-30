8. Post Overload

Now imagine:

Normal traffic:

100 posts/sec

Suddenly:

Viral event

100,000 posts/sec

If every request immediately writes to MongoDB:

100,000 requests
       │
       ▼
   MongoDB
       │
       ❌
   Overloaded

Instead:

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

This is the important load-buffering architecture.

9. Complete Production Architecture

For your backend learning, I would design it like this:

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