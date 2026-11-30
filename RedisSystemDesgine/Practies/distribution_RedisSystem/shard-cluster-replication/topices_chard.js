| Concept      | One-line meaning                                                                          |
| ------------ | ----------------------------------------------------------------------------------------- |
| **Sharding** | Splits **different data** across multiple Redis nodes to increase storage and throughput. |
| **Replica**  | Keeps a **copy of the same data** on another node for high availability and read scaling. |
| **Cluster**  | A **group of Redis nodes** that provides sharding + replication + automatic failover.     |



Easy memory trick
Sharding  → Split data
Replica   → Copy data
Cluster   → Manage many nodes together

Example:

Sharding:
Node A → Users 1–1000
Node B → Users 1001–2000

Replica:
Primary → Users 1–1000
Replica → Same Users 1–1000

Cluster:
Node A + Replica A
Node B + Replica B
Node C + Replica C