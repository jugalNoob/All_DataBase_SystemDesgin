These are the topics that move you from using databases to understanding how databases are built internally.

1. B-Tree vs LSM Tree

These are two different ways databases store data.

B-Tree

Used by:

MongoDB (indexes)
MySQL
PostgreSQL
How it works

Data is stored in a tree.

          50
        /    \
      20      80
     / \      / \
   10 30    60 90

Search:

50
 ↓
20
 ↓
30

Very few steps.

Read Performance

Excellent.

Find User
    ↓
Index
    ↓
Result

Fast.

Write Performance

To insert:

Insert
 ↓
Find location
 ↓
Update page

Sometimes pages split.

Page Full
    ↓
Split Page

Extra work.

Best For
Read-heavy systems

Examples:

Banking
E-commerce
User profile lookup
LSM Tree

LSM:

Log Structured Merge Tree

Used by:

Cassandra
RocksDB
LevelDB
ScyllaDB
How it works

Instead of writing directly to disk:

Write
 ↓
Memory

Memory structure:

MemTable

When full:

MemTable
 ↓
Disk File
Example

Write:

A
B
C
D

Stored in memory.

Later:

A B C D

Written to disk together.

Benefit

Writes become very fast.

Drawback

Reads may need:

File 1
File 2
File 3
File 4

More searching.

Interview Answer
B-Tree = Faster reads

LSM Tree = Faster writes



2. Page Cache

Disk is slow.

Operating system keeps recently used disk pages in RAM.

This is called:

Page Cache

Example:

Disk
 ↓
Page Cache
 ↓
Application

First query:

Disk Read

Slow.

Second query:

Page Cache

Fast.

Why important?

If page cache is large:

Less Disk I/O

Performance improves.

3. Buffer Pool

Page Cache belongs to OS.

Buffer Pool belongs to database.

Example:

MySQL InnoDB

Uses Buffer Pool.

Flow:

Disk
 ↓
Buffer Pool
 ↓
Query

Example

Without buffer pool:

Every query
 ↓
Disk

Bad.

With buffer pool:

Frequently used pages
 ↓
RAM

Fast.

Difference
Page Cache = Operating System

Buffer Pool = Database
4. SSTables

SSTable means:

Sorted String Table

Used in:

Cassandra
RocksDB
ScyllaDB

Example

Disk file:

1 -> Apple
2 -> Banana
3 -> Mango
4 -> Orange

Sorted.

Benefit

Searching becomes easier.

Flow

Writes
 ↓
MemTable
 ↓
SSTable
5. Bloom Filters

Very popular interview topic.

Problem

Need to know:

Does User Exist?

Database lookup is expensive.

Bloom Filter helps.

It answers:

Probably Exists

or

Definitely Not Exists

Example

Email:

abc@gmail.com

Bloom Filter checks memory.

If says:

Definitely Not

Skip database.

Huge performance gain.

Used in:

Cassandra
Redis
Kafka
CDN systems
Interview line
Bloom Filter reduces unnecessary database reads.
6. Compaction

LSM databases create many SSTables.

Example:

File1
File2
File3
File4

Too many files.

Bad for reads.

Compaction merges them.

Before:

A
B
C
D
A
C
E
F

After:

A
B
C
D
E
F

Single file.

Benefits

Less files
Less disk reads
Faster search

Used in:

Cassandra
RocksDB
ScyllaDB
7. MVCC

MVCC means:

Multi Version Concurrency Control

Very important.

Used by:

PostgreSQL
MySQL InnoDB

Problem

User A reading.

User B updating.

Without MVCC:

Lock

Everything waits.

With MVCC:

Database creates versions.

Example:

Version 1
Balance = 100

Update:

Version 2
Balance = 200

Reader sees:

100

Writer creates:

200

No blocking.

Benefit

Reads and writes happen together.
8. Lock Manager

Database controls locks.

Called:

Lock Manager

Example

Two users update same row.

Account = 100

User A:

Withdraw 50

User B:

Withdraw 20

Without lock:

Data corruption

With lock:

User A
 ↓
Lock

User B waits

Safe.

Types

Shared Lock
Many readers

Allowed.

Exclusive Lock
One writer

Allowed.

9. Query Optimizer

Most important database component.

You write:

SELECT *
FROM users
WHERE email='abc@gmail.com'

Database decides:

Use Index ?

or

Full Table Scan ?

This decision is made by:

Query Optimizer

Example

Table:

100 million rows

Optimizer chooses:

Email Index

instead of:

Scan 100 million rows

Interview answer:

Query Optimizer chooses the cheapest execution plan.
10. Distributed Consensus (Raft/Paxos)

Hard but very important.

Used in distributed databases.

Problem

Three servers:

Server A
Server B
Server C

Who is leader?

Need agreement.

Consensus means:

All nodes agree on one truth.

Example

MongoDB Election:

Primary
Secondary
Secondary

Primary dies.

Need new primary.

Nodes vote.

2 votes

Winner becomes leader.

This concept is called:

Consensus
Raft

Modern algorithm.

Easy to understand.

Used in:

etcd
Consul
CockroachDB

Flow

Leader
 ↓
Followers

Leader receives writes.

Followers copy.

If leader dies:

Election
 ↓
New Leader
Paxos

Older.

More complex.

Google used Paxos heavily.

Interview answer:

Raft and Paxos help distributed systems agree on a single leader and maintain consistency.
Database Researcher Learning Order
Stage 1

✅ B+ Tree
✅ Index Internals
✅ Cache
✅ WAL
✅ Checkpoints

Stage 2

✅ Page Cache
✅ Buffer Pool
✅ LSM Tree
✅ SSTables
✅ Bloom Filters
✅ Compaction

Stage 3

✅ MVCC
✅ Lock Manager
✅ Query Optimizer
✅ Transaction Manager

Stage 4

✅ Replication
✅ Sharding
✅ Consistent Hashing
✅ Raft
✅ Paxos

Stage 5

Build your own mini database:

Storage Engine
 ↓
B+ Tree Index
 ↓
WAL
 ↓
MVCC
 ↓
Replication

Once you can build a simplified version of these components yourself, you're approaching the skill set expected of database engineers and entry-level database researchers.

Job and salary 

If your goal is Database Engineer or Database Researcher, the jobs and salaries are usually higher than many standard backend roles because fewer people have deep database internals knowledge.

Career Path
Level 1: Backend Developer

Skills:

Node.js
MongoDB
PostgreSQL
Redis
Kafka
API Design
System Design

Typical experience:

0-3 years
Level 2: Senior Backend Engineer

Skills:

Distributed Systems
Caching
Sharding
Replication
Performance Optimization
Observability
High Scale Architecture

Typical experience:

3-7 years
Level 3: Database Engineer

Skills:

PostgreSQL Internals
MongoDB Internals
Query Optimization
Index Design
Replication
Storage Engine Concepts
Performance Tuning
Capacity Planning

Typical experience:

5-10 years

Work includes:

Fixing slow queries
Designing schemas
Optimizing databases handling millions of records
Managing replication and failover
Level 4: Distributed Systems Engineer

Skills:

Raft
Paxos
Consensus
Storage Engines
Kafka Internals
Cassandra
CockroachDB
Distributed Databases

Typical experience:

7-12 years

Work includes:

Building database infrastructure
Designing storage systems
Large-scale distributed platforms
Level 5: Database Research Engineer

Skills:

Database Internals
Storage Engines
Query Optimizers
Compilers
Operating Systems
Distributed Systems
Algorithms
Research Papers

Work includes:

Building new database features
Creating storage engines
Improving query planners
Designing distributed databases
Companies Hiring Database Engineers

Examples include:

MongoDB
Oracle
Microsoft
Google
Amazon
Meta
Snowflake
Databricks
Cockroach Labs
Approximate Salary Ranges (India)

These vary widely by city, company, and experience.

Backend Developer
₹5 LPA - ₹20 LPA
Senior Backend Engineer
₹20 LPA - ₹50+ LPA
Database Engineer
₹20 LPA - ₹60+ LPA

Top product companies can go significantly higher.

Distributed Systems Engineer
₹40 LPA - ₹1 Crore+

At top-tier companies, total compensation can exceed this.

Database Research Engineer
₹40 LPA - ₹1.5 Crore+

These roles are rare and usually require deep expertise.

Looking at Your Current Learning

From the topics you've been studying:

MongoDB internals
Replication
Sharding
Indexing
Locking
Consistency models
Kafka
Redis
System design

You are already covering many topics expected of a strong backend engineer and beginning database-engineering concepts.

A practical next roadmap would be:

1. PostgreSQL Internals
2. MVCC
3. WAL
4. Query Optimizer
5. B+ Trees
6. LSM Trees
7. Raft
8. Paxos
9. Operating Systems
10. Build a Mini Database

The "build a mini database" step is what starts to separate database engineers from application developers. Understanding how storage, indexing, transactions, and replication are implemented is the core of database engineering.