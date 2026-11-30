                 CLIENT
                   │
                   ↓
             Load Balancer
                   │
          ┌────────┼────────┐
          ↓        ↓        ↓
       Node-1   Node-2   Node-3
          │        │        │
          └────────┼────────┘
                   ↓
              Rate Limit
                 Redis
                   │
                   ↓
               Zod
              Validation
                   │
                   ↓
             Normalize Email
                   │
                   ↓
             Bloom Filter
                   │
             ┌─────┴─────┐
             │           │
           NO          MAYBE
             │           │
           401           ↓
                     MongoDB
                      Primary
                         │
                         ↓
                  Password Hash
                     Compare
                         │
                   ┌─────┴─────┐
                   │           │
                 FAIL        SUCCESS
                   │           │
                   ↓           ↓
                Counter      Session
                 Redis        Redis
                   │           │
                   ↓           ↓
               Security       JWT
                            / Session
                               │
                               ↓
                            Response
                               │
                               ↓
                              Kafka
                               │
                    ┌──────────┼─────────┐
                    ↓          ↓         ↓
                  Audit     Analytics   Alert