Redis can fail due to:

Connection timeout / network issues

Memory limits / eviction

Node crash or cluster failover

High load / too many requests

To handle these, we use fault tolerance patterns.


| Pattern                  | Redis Failure Use Case                | Benefit                                       |
| ------------------------ | ------------------------------------- | --------------------------------------------- |
| **Retry**                | Transient network or command failures | Handles short-term issues without user impact |
| **Circuit Breaker**      | Redis slow or down repeatedly         | Prevents cascading failures                   |
| **Failover**             | Node crash or cluster fail            | Ensures availability through replication      |
| **Graceful Degradation** | Redis fully unavailable               | System still responds, maybe slower           |
