ka Components

For a consumer group:

Consumer
      │
      ▼
Group Coordinator
      │
      ▼
Partition Assignment
      │
      ▼
Consumers Read Messages

Coordinator is actually one of the Kafka brokers.

Not a separate server.

Interview Answer

What is Kafka Consumer Group Coordinator?

The Group Coordinator is a Kafka broker responsible for managing a consumer group. It tracks group membership, receives heartbeats, performs partition assignment, stores consumer offsets, and triggers rebalancing when consumers join, leave, or fail.