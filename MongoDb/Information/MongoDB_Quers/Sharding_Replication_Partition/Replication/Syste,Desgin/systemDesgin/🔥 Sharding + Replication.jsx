🔥 Sharding + Replication – Q&A
1️⃣ What is the difference between Sharding and Replication?


| Feature | Sharding           | Replication        |
| ------- | ------------------ | ------------------ |
| Purpose | Scalability        | High Availability  |
| Data    | Split across nodes | Same copy on nodes |
| Use     | Large datasets     | Fault tolerance    |


2️⃣ Can we use Sharding and Replication together?

👉
Yes ✅ (Recommended in production)

👉 Each shard is a Replica Set

3️⃣ How does architecture look?

👉

Client
  ↓
mongos (router)
  ↓
-----------------------------
| Shard1 | Shard2 | Shard3 |
-----------------------------
   ↓        ↓        ↓
Replica   Replica   Replica
 Set        Set       Set

4️⃣ What happens when you insert data?

👉

Request goes to mongos
Shard key decides shard
Data goes to shard’s Primary
Replicated to Secondaries
5️⃣ What happens during read?

👉

From Primary → latest data
From Secondary → faster but may be stale
6️⃣ What is the role of mongos?

👉

Routes queries
Decides shard
Hides complexity
7️⃣ What happens if one shard fails?

👉

If replica set exists → failover
Otherwise → data unavailable
8️⃣ What happens if Primary of a shard fails?

👉

Election occurs inside that shard
New Primary selected
System continues
9️⃣ What is hotspot problem?

👉

One shard gets more traffic
Happens in range sharding
🔟 How to avoid hotspot?

👉

Use hash sharding
Choose good shard key
1️⃣1️⃣ What is shard key?

👉
Field used to decide which shard stores data

1️⃣2️⃣ What is chunk in sharding?

👉
Small partition of data moved between shards

1️⃣3️⃣ What is balancer?

👉

Redistributes chunks
Keeps shards balanced
1️⃣4️⃣ What is read/write flow?

👉

Write → mongos → shard primary → replication
Read → mongos → shard (primary/secondary)

1️⃣5️⃣ What happens if mongos fails?

👉

No data loss
Just routing issue
Use multiple mongos instances
1️⃣6️⃣ What is replication lag impact in sharding?

👉

Secondary reads may be stale
Happens per shard
1️⃣7️⃣ How to ensure consistency?

👉

writeConcern: "majority"
readConcern: "majority"
1️⃣8️⃣ What is scatter-gather query?

👉
Query sent to all shards

1️⃣9️⃣ When does scatter-gather happen?

👉
When query does NOT include shard key

2️⃣0️⃣ Real-world example?

👉

Instagram → sharding + replication
Amazon → same architecture
🧠 Scenario-Based Questions (Very Important)
🔥 Q1: Primary of Shard2 fails, what happens?

👉

Election in Shard2
New Primary selected
Only that shard affected
🔥 Q2: One shard overloaded, why?

👉

Bad shard key
Range sharding issue
🔥 Q3: Read returns old data, why?

👉

Reading from Secondary
Replication lag
🔥 Q4: Query is slow, why?

👉

Scatter-gather
No shard key used
🔥 Q5: Data lost even with replication?

👉

writeConcern = 1
Primary crashes before replication
🧠 Final Interview Answer

👉
“In production, MongoDB uses sharding for horizontal scaling and replication for fault tolerance. Each shard is a replica set, and mongos routes queries based on shard key while ensuring high availability through replication.”

🚀 Pro Tip (Very Important)

Say this in interview:

👉
“Sharding distributes data, replication protects data.”

If you want next level 🔥