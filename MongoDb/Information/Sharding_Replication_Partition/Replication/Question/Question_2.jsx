Important Database Replication Topics for Interviews

Since you already understand backend/system design, focus on these core replication concepts.

1️⃣ What is Replication?

Most important first question.

Answer:

Replication means copying data from one database server to other database servers automatically.

2️⃣ Why Replication is Used?


| Purpose           | Meaning                            |
| ----------------- | ---------------------------------- |
| High Availability | DB still works if one server fails |
| Read Scaling      | multiple replicas handle reads     |
| Backup/Safety     | extra copy of data                 |
| Disaster Recovery | recover after crash                |
| Fault Tolerance   | system reliability                 |




3️⃣ Primary-Replica Architecture

Very important.

         Primary DB
        (Writes)
             |
 -------------------------
 |           |           |
Replica1   Replica2   Replica3
 (Reads)    (Reads)    (Reads)



 4️⃣ Difference Between Primary and Replica


 | Primary         | Replica      |
| --------------- | ------------ |
| handles writes  | mostly reads |
| source of truth | copied data  |
| updates data    | syncs data   |



5️⃣ Synchronous vs Asynchronous Replication

Most commonly asked.

Synchronous Replication
Primary waits for replica ACK
Benefit
strong consistency
Problem
slower writes
Asynchronous Replication
Primary writes first
Replica syncs later
Benefit
faster writes
Problem
replication lag]


6️⃣ What is Replication Lag?

Very important interview topic.

Meaning:

Replica is behind primary

Example:

Primary updated data
Replica not updated yet



7️⃣ What Problems Can Replication Lag Cause?


| Problem        | Example                     |
| -------------- | --------------------------- |
| stale reads    | old data shown              |
| inconsistency  | different results           |
| user confusion | updated profile not visible |




8️⃣ Read Replica Scaling

Common system design question.

App
 |
 -------------------
 |        |        |
Replica1 Replica2 Replica3

Used for:

dashboards
analytics
heavy read traffic
9️⃣ Failover

Very important.

Meaning:

If primary dies
replica becomes new primary
🔟 Automatic Failover vs Manual Failover
Type	Meaning
Manual	engineer promotes replica
Automatic	system promotes automatically
1️⃣1️⃣ Leader Election

Important distributed systems topic.

Question:

Which replica becomes new primary?

Systems use:

consensus
election algorithms
1️⃣2️⃣ CAP Theorem

Very important for senior interviews.

Concept:

Consistency
Availability
Partition Tolerance
1️⃣3️⃣ Eventual Consistency

Often asked with async replication.

Meaning:

All replicas become consistent eventually
1️⃣4️⃣ Split Brain Problem

Advanced topic.

Meaning:

Two databases think they are primary

Dangerous.

Can cause data corruption.

1️⃣5️⃣ Replication Strategies
Strategy	Meaning
Master-Slave	one write node
Master-Master	multiple write nodes
Multi-Leader	multiple primaries
1️⃣6️⃣ Multi-Master Replication

Advanced concept.

Multiple servers accept writes

Problem:

conflict resolution
1️⃣7️⃣ Conflict Resolution

Asked in distributed systems interviews.

Example:

Two users update same row simultaneously

How system resolves conflict?

1️⃣8️⃣ Write-Ahead Log (WAL)

Very important internal topic.

Primary database stores:

change logs

Replicas replay logs.

Used in:

PostgreSQL
MySQL
1️⃣9️⃣ Binlog Replication

Important for MySQL.

Primary writes:

binary logs

Replica copies and replays.

2️⃣0️⃣ Read/Write Splitting

Very common interview topic.

Writes → Primary
Reads → Replicas


2️⃣1️⃣ Replication vs Sharding

| Replication      | Sharding                |
| ---------------- | ----------------------- |
| copies same data | splits data             |
| improves reads   | improves storage/writes |
| redundancy       | partitioning            |





2️⃣2️⃣ How Companies Scale Databases?

Expected answer:

Replication
Sharding
Caching
Read replicas
Partitioning





2️⃣3️⃣ MongoDB Replication

Important if you use MongoDB.

Topics:

Replica Set
Primary
Secondary
Arbiter
Election
2️⃣4️⃣ Kafka Replication vs Database Replication

Good advanced comparison.

Kafka	Database
partition replication	full data replication
ISR	replica nodes
log streaming	data syncing


2️⃣5️⃣ Most Important Real Interview Question
"What happens if primary database crashes?"

Expected concepts:

failover
replica promotion
leader election
possible replication lag
reconnection