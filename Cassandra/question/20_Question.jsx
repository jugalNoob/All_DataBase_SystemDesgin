Here are 🔥 20 real Cassandra interview questions (with clear, interview-ready answers) based on Apache Cassandra — exactly what companies ask.

🚀 🧠 BASIC → INTERMEDIATE
1. What is Cassandra?

👉 Distributed NoSQL DB designed for high availability + high write throughput

2. Why use Cassandra?

👉 For:

Massive writes
Horizontal scaling
No single point of failure
3. Cassandra vs MongoDB?

👉

Cassandra → write-heavy, distributed
MongoDB → flexible queries
4. What is a Node & Cluster?
Node → single server
Cluster → group of nodes
5. What is Replication Factor?

👉 Number of copies of data across nodes

6. What is Consistency Level?

👉 Controls read/write consistency

Examples:

ONE
QUORUM
ALL
7. What is Partition Key? (🔥 IMPORTANT)

👉 Decides:

Data distribution
Which node stores data
8. What is Clustering Key?

👉 Defines:

Sorting order inside partition
9. Primary Key structure?
PRIMARY KEY ((partition_key), clustering_key)

10. Why no joins in Cassandra?

👉 Designed for:

Fast reads
Distributed queries

Joins would slow everything ❌

🔥 INTERMEDIATE → ADVANCED
11. What is denormalization?

👉 Storing same data in multiple tables
👉 Improves read performance

12. What is a hot partition?

👉 When too much data goes to one node

13. How to avoid hot partitions?
Use high-cardinality keys
Add composite keys
14. What are large partitions?

👉 Too much data in one partition → slow reads

15. How to handle large partitions?

👉 Example:

(user_id, day)


Split data over time

16. What is eventual consistency?

👉 Data may not be immediately consistent across nodes

17. How does Cassandra write work?

👉 Flow:

Write → Commit log → Memtable → SSTable

18. What is compaction?

👉 Merging SSTables to optimize storage

19. What is hinted handoff?

👉 Temporary storage of failed writes for later delivery

20. What is read repair?

👉 Fix inconsistent replicas during reads

🚀 🔥 SYSTEM DESIGN QUESTIONS (VERY IMPORTANT)
Bonus (They ask this often 👇)
Q: Design Instagram Feed using Cassandra

👉 Answer:

feed_by_user table
Fanout on write
Partition key = user_id

Q: When NOT to use Cassandra?

👉

Small apps
Complex queries
Strong consistency needed
💥 FINAL INTERVIEW TIP

👉 Don’t just answer — explain WHY:

Example:

❌ Bad:

“Partition key stores data”

✅ Good:

“Partition key determines data distribution across nodes, and a poor choice can lead to hot partitions and performance bottlenecks.”

🎯 What You Should Focus On

If short on time:

🔥 MUST KNOW:

Partition key
Query-based design
Denormalization
Hot partition problem