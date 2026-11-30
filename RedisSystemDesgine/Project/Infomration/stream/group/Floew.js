                         POST /users
                              |
                              v
                         XADD user-stream
                              |
                              v
                    ┌───────────────────┐
                    │   user-stream     │
                    │                   │
                    │  1-0 Jugal        │
                    │  2-0 Anku         │
                    │  3-0 Rahul        │
                    └─────────┬─────────┘
                              |
                              v
                     Consumer Group
                      signup-group
                              |
                ┌─────────────┴─────────────┐
                v                           v
          worker-1                     worker-2
                |                           |
             process                     process
                |                           |
             XACK ✅                     XACK ✅



             XREADGROUP
    |
    v
Message delivered
    |
    v
Processing fails ❌
    |
    v
PENDING
    |
    v
Retry
    |
    +---- success ---> XACK
    |
    +---- failure ---> retry again
    |
    +---- max retries ---> DLQ