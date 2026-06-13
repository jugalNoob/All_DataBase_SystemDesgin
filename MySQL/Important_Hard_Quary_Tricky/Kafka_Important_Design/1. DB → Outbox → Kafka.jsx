Yes, that's the general tradeoff.

1. DB → Outbox → Kafka
API
 ↓
MongoDB
 ↓
Outbox
 ↓
Kafka
 ↓
Consumer

Advantages

Very reliable
No lost events
Strong consistency between DB and event
Good for orders, payments, signup, inventory

Disadvantages

Extra database write (Outbox)
Extra polling worker
More latency
Lower throughput compared to direct Kafka