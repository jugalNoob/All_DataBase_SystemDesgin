🧠 5. Replication (high availability system)

MongoDB uses:

👉 Replica Set

Primary → Writes
Secondary → Copies data

Internal flow:
Write goes to Primary
Primary writes to oplog (operation log)
Secondary reads oplog
Applies same operations
⚡ Consistency levels:
Strong (primary reads)
Eventual (secondary reads)