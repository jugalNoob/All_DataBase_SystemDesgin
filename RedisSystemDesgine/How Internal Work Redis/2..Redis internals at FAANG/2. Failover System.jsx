🔁 2. Failover System (Master → Replica)

Redis uses asynchronous replication

Flow:
Client → Master Node → Replica Nodes

If Master fails:
Sentinel detects failure
Replica is promoted to master
Cluster updates slot mapping

Redis Sentinel handles this process.

🧠 Important:
No strict consistency
Eventual consistency model