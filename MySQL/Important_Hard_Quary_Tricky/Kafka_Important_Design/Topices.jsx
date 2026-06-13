| System         | Priority    | Architecture          |
| -------------- | ----------- | --------------------- |
| Payment        | Reliability | DB → Outbox → Kafka   |
| Order Service  | Reliability | DB → Outbox → Kafka   |
| User Signup    | Reliability | DB → Outbox → Kafka   |
| Banking        | Reliability | DB → Outbox → Kafka   |
| Chat App       | Throughput  | Kafka → Consumer → DB |
| Analytics      | Throughput  | Kafka → Consumer → DB |
| Click Tracking | Throughput  | Kafka → Consumer → DB |
| Logs           | Throughput  | Kafka → Consumer → DB |
