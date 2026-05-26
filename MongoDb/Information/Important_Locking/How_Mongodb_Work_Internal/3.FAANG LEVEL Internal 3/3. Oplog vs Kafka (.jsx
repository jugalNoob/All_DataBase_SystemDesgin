🧠 3. Oplog vs Kafka (VERY IMPORTANT FAANG QUESTION)
🔥 MongoDB Oplog:
Capped collection
Stores DB operations
Used for replication

Example:

{ op: "i", ns: "users", o: {...} }

🔥 Kafka:
Distributed event streaming system
Append-only log
Partitioned topics
⚡ Comparison:

| Feature   | MongoDB Oplog     | Kafka           |
| --------- | ----------------- | --------------- |
| Purpose   | DB replication    | event streaming |
| Storage   | capped collection | log segments    |
| Ordering  | per replica set   | per partition   |
| Retention | small window      | configurable    |
| Consumers | secondaries       | many apps       |

🧠 Key insight:

👉 Oplog = internal replication log
👉 Kafka = external event streaming platform
