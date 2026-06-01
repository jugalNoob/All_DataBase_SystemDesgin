These are MongoDB storage engine fundamentals. If you understand these deeply, you start moving from "backend developer" thinking to "database engineer" thinking.

1. WiredTiger Cache
What is it?

MongoDB uses the WiredTiger Storage Engine.

WiredTiger keeps frequently used data in RAM.

Think:

Disk (Slow)
    ↓
WiredTiger Cache (Fast)
    ↓
MongoDB Query

Without cache:

User Query
    ↓
Disk Read
    ↓
Response

Very slow.

With cache:

User Query
    ↓
Cache Read
    ↓
Response

Very fast.

Example

User profile:

{
  name: "Jugal",
  email: "abc@gmail.com"
}

Requested 1000 times per minute.

MongoDB keeps it in cache.

No disk access needed.

Optimization

Keep frequently accessed data small.

Bad:

{
  userInfo:{},
  posts:[100000 items]
}

Good:

users
posts

Separate collections.

2. BSON Storage
What is BSON?

MongoDB stores data as BSON.

BSON means:

Binary JSON

JSON:

{
  name:"Jugal",
  age:25
}

MongoDB internally:

010010101010...

Binary format.

Why BSON?

Supports:

Date
ObjectId
Decimal128
Binary
Array

Faster than text parsing.

Storage Example

Document:

{
  _id:ObjectId(),
  name:"Jugal",
  age:25
}

Stored in .wt files as BSON.

collection-1.wt
collection-2.wt
3. B+ Tree Indexes

Most important topic.

Without Index

Query:

db.users.find({
 email:"abc@gmail.com"
})

MongoDB:

Check row 1
Check row 2
Check row 3
...
Check row 1,000,000

Called:

COLLSCAN

Very slow.

With Index
db.users.createIndex({
 email:1
})

MongoDB creates:

B+ Tree

Example:

              M
           /     \
         G         T
      /      \    /   \
   A-F     H-L  N-S  U-Z

Search:

root
 ↓
branch
 ↓
leaf

Only few comparisons.

Complexity

Without index:

O(n)

With B+ Tree:

O(log n)

Huge improvement.

Optimization

Create indexes for:

email
username
createdAt
status

Frequently searched fields.

4. Journal (WAL)

WAL:

Write Ahead Log
Problem

User writes data.

Before saving to disk:

Server Crash

Data lost.

Solution

MongoDB first writes:

Journal Log

Then writes real data.

Flow:

Write Request
     ↓
Journal
     ↓
Data File

Example:

{
 amount:1000
}

Journal:

INSERT amount=1000

Crash occurs.

MongoDB replays journal.

Data recovered.

5. Checkpoints

Checkpoint means:

Save current memory state to disk

Flow:

RAM
 ↓
Modified Data
 ↓
Checkpoint
 ↓
Disk

Without checkpoint:

Huge recovery time

With checkpoint:

Fast recovery

Example

Every few seconds:

Cache → Disk

MongoDB creates checkpoint.

6. Compression

Data occupies space.

MongoDB compresses data.

Without compression:

1 TB

After compression:

400 GB

Example:

aaaaaaaabbbbbbbbcccccccc

Compressed:

a8b8c8

Conceptually.

Benefits:

Less storage
Less I/O
Faster reads

MongoDB commonly uses:

Snappy
Zlib
Zstd
7. Working Set vs RAM

Very important interview topic.

Working Set means:

Data frequently used by application

Example:

Database:

1 TB

Frequently used:

20 GB

Working Set:

20 GB

Case 1

RAM:

64 GB

Working Set:

20 GB

Everything fits.

Fast.

Case 2

RAM:

8 GB

Working Set:

20 GB

Disk access happens constantly.

Slow.

Rule:

Working Set <= Available RAM

Best performance.

8. Collection Scan vs Index Scan
Collection Scan
db.users.find({
 city:"Delhi"
})

No index.

MongoDB checks every document.

COLLSCAN

Slow.

Index Scan
db.users.createIndex({
 city:1
})

Query:

db.users.find({
 city:"Delhi"
})

Uses:

IXSCAN

Fast.

Check:

.explain("executionStats")

Look for:

COLLSCAN

or

IXSCAN
9. Disk I/O Bottlenecks

Disk operations are expensive.

Fast:

RAM

Slow:

SSD

Very Slow:

HDD

Problem

Query:

db.orders.find({})

50 million rows.

Disk continuously reads.

I/O becomes bottleneck.

Symptoms

High latency
Slow API
CPU low
Disk usage high

Solutions

Add Index
createIndex()
Cache
Redis
Pagination
limit(20)
Better Queries

Avoid:

find({})
10. Memory Optimization

Goal:

Use RAM efficiently
Bad Schema
{
 user:{},
 posts:[100000]
}

Huge document.

Good Schema
users
posts
comments

Separate collections.

Projection

Bad:

find({})

Returns everything.

Good:

find(
 {},
 {name:1}
)

Only needed fields.

Less memory.

Proper Indexes

Good indexes reduce memory and disk reads.

Remove Unused Indexes

Too many indexes:

More RAM
More writes

Every insert updates indexes.

Complete MongoDB Read Path
User Query
      ↓
Query Engine
      ↓
B+ Tree Index
      ↓
WiredTiger Cache
      ↓
Found in Cache ?
      ↓ Yes
Response

      ↓ No
Disk Read
      ↓
Cache
      ↓
Response
Complete MongoDB Write Path
Insert
   ↓
Journal (WAL)
   ↓
WiredTiger Cache
   ↓
Checkpoint
   ↓
Disk (.wt files)

For a future Database Engineer / Database Researcher, the next storage topics after these are:

B-Tree vs LSM Tree
Page Cache
Buffer Pool
SSTables
Bloom Filters
Compaction
MVCC
Lock Manager
Query Optimizer
Distributed Consensus (Raft/Paxos)

These are the concepts used inside databases such as MongoDB, PostgreSQL, Cassandra, MySQL, and CockroachDB.