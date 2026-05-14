Apache Cassandra is a distributed NoSQL database designed 
for high scalability, high availability, and massive write throughput 🚀

🔹 What is Apache Cassandra?

It’s a wide-column store database (like a mix of key-value + 
    table structure) used when you need:

Millions of writes per second
No single point of failure
Horizontal scaling across servers



🔥 Key Features (Why companies use it)
1. ⚡ High Write Performance
Optimized for write-heavy systems
Writes are append-only (no locking) → super fast

👉 Example:

Logging systems
IoT data ingestion
Real-time analytics



2. 🌍 Distributed by Design
No master node ❌
All nodes are equal (peer-to-peer)

👉 If 1 node dies → system still works ✅




2. 🌍 Distributed by Design
No master node ❌
All nodes are equal (peer-to-peer)

👉 If 1 node dies → system still works ✅

3. 📈 Horizontal Scalability
Add more servers → performance increases linearly

👉 Used by:

Netflix
Facebook
Uber
4. 🔁 Tunable Consistency

You can choose consistency level:

ONE → fast but less consistent
QUORUM → balanced
ALL → strong consistency

👉 Tradeoff between speed vs accuracy

5. 💾 Data Replication
Data automatically replicated across nodes
Configurable replication factor (e.g., 3 copies)
🧠 Cassandra Architecture (Important for interviews)
Client
   |
   v
Coordinator Node
   |
   v
-------------------------
| Node A  | Node B  | Node C |
-------------------------
     (Data replicated)

Key Concepts:
Node → single server
Cluster → group of nodes
Partition Key → decides where data is stored
Replication Factor → number of copies
📦 Data Model (Simple)

Instead of joins like MongoDB/SQL:

Table: users_by_email

email (PK)     | name     | age
--------------------------------
abc@gmail.com  | Jugal    | 25


👉 Query must match partition key

⚠️ Limitations (VERY IMPORTANT)

Cassandra is powerful but not always the best choice:

❌ No joins
❌ No complex queries
❌ Data modeling is query-driven
❌ Eventual consistency (by default)

🆚 Cassandra vs MongoDB (Quick)


| Feature  | Cassandra 🟢       | MongoDB 🔵   |
| -------- | ------------------ | ------------ |
| Writes   | 🔥 Very Fast       | Fast         |
| Scaling  | Horizontal         | Horizontal   |
| Joins    | ❌ No               | ✅ Yes        |
| Schema   | Fixed-ish          | Flexible     |
| Best For | High write systems | General apps |




🚀 Real Use Cases
Messaging systems (WhatsApp-like)
Time-series data
Event logging (Kafka consumers → Cassandra)
Recommendation engines
💡 When YOU should use it (your system design)

Since you're working on:

Kafka
High throughput APIs
Scalable systems

👉 Cassandra is PERFECT when:

Kafka Consumer → Cassandra (store events)


Because:

Handles 100k+ writes/sec easily
No DB bottleneck
Scales with traffic
🧠 Interview Tip (Important)

If interviewer asks:

👉 “Why Cassandra?”

You say:

“For write-heavy, distributed systems requiring high availability and linear scalability, Cassandra is preferred due to its peer-to-peer architecture and tunable consistency.”

✅ Simple Summary
NoSQL distributed DB
Best for high writes + scaling
No joins, query-driven design
Used in real-time big systems