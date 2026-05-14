⚡ 8. Scaling Strategy (FAANG-level)
1. MongoDB Scaling
✔ Sharding key:
userId


Why?

distributes load evenly
avoids hot partition
2. Kafka Scaling
Partition by transactionId or userId
Ensures ordering per user
Partition 1 → User A transactions
Partition 2 → User B transactions

3. Horizontal Scaling


| Component | Scale Method                    |
| --------- | ------------------------------- |
| API       | Node.js cluster + load balancer |
| Kafka     | multi-broker cluster            |
| MongoDB   | sharded cluster                 |
| Consumers | auto-scaling workers            |




🔄 9. Failure Handling
Scenario 1: Wallet debit succeeds, credit fails

Solution:

Kafka retry
Compensation event:
refund-user event

Scenario 2: Consumer crash

Solution:

Kafka replays messages
Offset tracking ensures recovery
Scenario 3: MongoDB failure

Solution:

Replica set failover
Secondary becomes primary