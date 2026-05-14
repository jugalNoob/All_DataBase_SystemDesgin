✅ After (Correct)
Sharding distributes both reads and writes across multiple databases using a shard key.


🔥

MongoDB Sharding – Interview Q&A
1️⃣ What is Sharding?

👉
Sharding is a technique to horizontally scale a database by distributing data across multiple servers (shards).

2️⃣ Why do we need Sharding?

👉

To handle large data (TBs, PBs)
To support high traffic (reads/writes)
To remove single point of failure
To improve performance and scalability
3️⃣ What is a Shard?

👉
A shard is a subset of data stored on a separate node/server.

4️⃣ What is a Shard Key?

👉
A shard key is a field used to decide which shard stores the document.

Example:

{ user_id: 101 }

5️⃣ Types of Sharding?

👉

Range Sharding
Hash Sharding
Zone Sharding
6️⃣ What is Hash Sharding?

👉
MongoDB applies a hash function on shard key and distributes data evenly across shards.

7️⃣ What is Range Sharding?

👉
Data is stored based on value ranges of shard key.

8️⃣ What is Zone Sharding?

👉
Data is stored based on regions/tags (e.g., India, US).

9️⃣ What is mongos?

👉
mongos is a router that:

receives queries
decides which shard to use
🔟 What is Config Server?

👉
Stores metadata:

which shard has which data
1️⃣1️⃣ How does insert work in sharding?

👉

Client sends request
Goes to mongos
mongos checks shard key
Routes to correct shard
1️⃣2️⃣ Does sharding create multiple collections?

👉
❌ No
👉 There is one logical collection, data is split internally.

1️⃣3️⃣ What is Chunk in MongoDB?

👉
A chunk is a small piece of data in a shard.

MongoDB splits data into chunks
Moves chunks between shards
1️⃣4️⃣ What is Balancer?

👉
Balancer ensures:

equal distribution of chunks
moves data between shards automatically
1️⃣5️⃣ What is Hotspot Problem?

👉
When one shard gets most of the traffic.

Example:

Range sharding with increasing IDs
1️⃣6️⃣ How does Hash Sharding solve hotspot?

👉
By distributing data randomly and evenly across shards.

1️⃣7️⃣ What is a good Shard Key?

👉

High cardinality (many unique values)
Even distribution
Frequently used in queries
1️⃣8️⃣ What is a bad Shard Key?

👉

Low cardinality (gender, status)
Monotonic values (timestamp, auto increment)
1️⃣9️⃣ Can we change shard key later?

👉
❌ Very difficult
👉 Requires re-sharding (costly operation)

2️⃣0️⃣ Difference: Sharding vs Replication

👉


| Feature | Sharding   | Replication       |
| ------- | ---------- | ----------------- |
| Purpose | Scale      | High availability |
| Data    | Split      | Same copy         |
| Use     | Large data | Backup            |



2️⃣1️⃣ What happens if a shard fails?

👉

If replica set exists → failover
Otherwise → data loss risk
2️⃣2️⃣ How does query work?

👉

If shard key used → targeted query (fast)
If not → scatter-gather (slow)
2️⃣3️⃣ What is Scatter-Gather?

👉
Query goes to all shards, then results are combined.

2️⃣4️⃣ When to use Hash vs Range?

👉

Hash → high scale, even load
Range → range queries
2️⃣5️⃣ Real-world Example?

👉

Instagram → hash sharding (users/posts)
Amazon → range (price filters)
🧠 Final Interview Killer Answer

👉
“Sharding is used to scale databases horizontally by distributing data across multiple shards using a shard key. MongoDB uses mongos as a router and config servers for metadata, while chunks and balancers ensure even data distribution.”