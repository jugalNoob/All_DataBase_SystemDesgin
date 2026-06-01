Perfect 👍 — here are MongoDB Replication Interview Questions & Answers (basic → advanced). This is exactly what you can use in interviews 🔥

🔥 MongoDB Replication – Q&A
1️⃣ What is Replication in MongoDB?

👉
Replication is the process of maintaining
 multiple copies of data across differen
  servers using replica sets to ensure
   high availability and fault tolerance.

2️⃣ What is a Replica Set?

👉
A replica set is a group of
MongoDB servers that maintain the same data.

Primary + Secondary + (optional Arbiter)


3️⃣ What is the role of Primary?

👉
Handles all write operations
Serves reads (default)
Only one primary at a time


4️⃣ What is Secondary?

👉

Replicates data from primary using oplog
Can serve reads (optional)


5️⃣ What is Oplog?

👉
Oplog (operation log) is a special
 collection that records all write operations.


Secondaries replay it to stay in sync.

6️⃣ How does replication work?

👉

Write goes to Primary
Stored in Oplog
Secondaries read Oplog
Apply same operations


7️⃣ What is Automatic Failover?

👉
If primary fails:

Secondaries → election → new primary selected

8️⃣ What is Arbiter?

👉

Participates in election


Does NOT store data


Helps maintain odd voting


9️⃣ What is Read Preference?

👉
Defines where reads go:

primary
secondary
primaryPreferred
secondaryPreferred
nearest

🔟 What is Write Concern?

👉
Defines how many nodes must confirm a write.

Example:

w:1 → only primary
w:"majority" → majority nodes

1️⃣1️⃣ What is Read Concern?

👉
Defines consistency level of reads.

Example:

local → fast, may be stale
majority → safe
linearizable → latest

1️⃣2️⃣ What is Replication Lag?

👉
Delay between primary and secondary data sync.

1️⃣3️⃣ What is Eventual Consistency?

👉
Data becomes consistent after some time due to replication delay.

1️⃣4️⃣ What happens if Primary crashes?

👉

Election starts
New primary selected
System resumes
1️⃣5️⃣ Can we read from Secondary?

👉
Yes, using readPreference, but data may be stale.

1️⃣6️⃣ What is Read/Write Separation?

👉

Writes → Primary
Reads → Secondary
1️⃣7️⃣ When NOT to use Secondary Reads?

👉

Payments
Real-time systems
Read-after-write scenarios
1️⃣8️⃣ What is Majority vs Linearizable?

👉

Majority → safe but may be slightly old
Linearizable → always latest
1️⃣9️⃣ What is a Hidden Secondary?

👉

Not visible to clients
Used for backups / analytics
2️⃣0️⃣ What is Delayed Secondary?

👉

Replicates data with delay
Used for recovery
2️⃣1️⃣ Difference: Replication vs Sharding


| Feature | Replication  | Sharding    |
| ------- | ------------ | ----------- |
| Purpose | Availability | Scalability |
| Data    | Same copy    | Split data  |
| Use     | Backup       | Large data  |


2️⃣2️⃣ What is Election Process?

👉

Nodes vote
Majority wins
New primary selected
2️⃣3️⃣ What is Split Brain Problem?

👉
Multiple nodes think they are primary (rare, prevented by voting).

2️⃣4️⃣ How to avoid stale reads?

👉

Use readConcern: "majority"
Use writeConcern: "majority"
Read from primary


2️⃣5️⃣ Real-world Example?

👉

Banking → strong consistency
Social media → eventual consistency
🧠 Final Interview Killer Answer

👉
“MongoDB replication uses replica sets where a primary node handles writes and secondaries replicate data using the oplog. It ensures high availability through automatic failover, supports read scaling, and provides configurable consistency using readConcern and writeConcern.”

🚀 Bonus Tip

If interviewer asks deeper:

👉 Say this:

“Replication ensures availability, while sharding ensures scalability, and both are used together in production systems.”

If you want next level 🔥

I can give: