4. Kafka → Message Key (Partitioning Strategy)

Kafka is not storage. It is event streaming system.

Message structure:
{
  key: "user123",
  value: { action: "ORDER_CREATED" }
}

🔹 Kafka Key Purpose:

👉 Controls which partition message goes to

Example:

| Key     | Partition                                          |
| ------- | -------------------------------------------------- |
| user123 | Partition 0                                        |
| user123 | Partition 0 (always same user goes same partition) |



Why important?
Maintains order per user
Scales consumers
🔥 Kafka Key Idea:

“Key decides routing + ordering of messages”