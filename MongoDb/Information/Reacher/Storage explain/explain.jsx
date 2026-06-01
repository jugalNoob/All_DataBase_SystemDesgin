If you want to become a database engineer/researcher, MongoDB Storage Engine is one of the most important topics.

Big Picture

When you run:

db.users.insertOne({
  name: "Jugal",
  age: 25
})

You see a document.

MongoDB sees:

Document
   ↓
BSON
   ↓
WiredTiger Storage Engine
   ↓
Memory Cache
   ↓
WAL (Journal)
   ↓
Disk (.wt files)
What is a Storage Engine?

A storage engine is the component that:

Stores data
Reads data
Updates data
Deletes data
Handles crashes
Manages memory

Think:

MongoDB
   ↓
Brain (Query Engine)

WiredTiger
   ↓
Heart of Storage

MongoDB's default storage engine is:

WiredTiger
Data Storage Flow

Suppose:

db.users.insertOne({
  name: "Jugal",
  age: 25
})
Step 1: BSON Conversion

MongoDB converts:

{
  "name": "Jugal",
  "age": 25
}

to BSON.

Why?

Faster
Binary format
Supports more data types
Step 2: WiredTiger Cache

Data first enters memory.

Application
    ↓
MongoDB
    ↓
WiredTiger Cache

Not disk yet.

Memory writes are fast.

Step 3: Journal (WAL)

Before actual disk write:

Journal

stores operation.

Example:

Insert User
name=Jugal
age=25

Think:

Journal = Safety Notebook

If server crashes:

Read journal
Replay operations
Recover data
Step 4: Data File

Then written to:

collection-xxx.wt

files.

Example:

users.wt
orders.wt
products.wt
WiredTiger Cache

Very important interview topic.

MongoDB keeps hot data in RAM.

RAM
 ├─ Frequently accessed users
 ├─ Active orders
 └─ Popular products

Benefits:

Avoid disk reads
Lower latency
Higher throughput
Read Operation

Suppose:

db.users.findOne({ email: "abc@gmail.com" })

MongoDB checks:

Cache?
Cache Hit
RAM
 ↓
Return immediately

Very fast.

Cache Miss
Disk
 ↓
Load into cache
 ↓
Return result

Slower.

Index Storage

Indexes are stored separately.

Example:

db.users.createIndex({
  email: 1
})

Internally:

Users Data
   ↓
users.wt

Email Index
   ↓
index_email.wt
B+ Tree Storage

MongoDB indexes use B+ Trees.

Example:

email

Index:

         [M]
        /   \
      [G]   [T]

Search:

abc@gmail.com

doesn't scan all documents.

Uses tree traversal.

Complexity:

O(log n)

instead of:

O(n)
Compression

WiredTiger compresses data.

Example:

Without compression:

100 GB

After compression:

40 GB

Benefits:

Less storage
Less disk IO
More cache efficiency
Checkpoint

Question:

What if cache has data but machine loses power?

Solution:

Checkpoint

Every so often:

RAM
 ↓
Persist to disk

Checkpoint creates a consistent snapshot.

Update Operation

When you update:

db.users.updateOne(
  { _id: 1 },
  { $set: { age: 30 } }
)

Flow:

Update
 ↓
Journal
 ↓
Cache
 ↓
Disk
Delete Operation
db.users.deleteOne({
  _id: 1
})

MongoDB:

Marks record deleted
Updates indexes
Writes journal
Checkpoint later
Storage Bottlenecks
1. Collection Scan

Bad:

db.users.find({
   email: "abc@gmail.com"
})

without index.

MongoDB:

Read all documents

Costly.

2. Large Documents

Bad:

16 MB document

Problems:

More RAM
More disk
More network
3. Too Many Indexes

Example:

20 indexes

Every insert must update:

Index1
Index2
Index3
...
Index20

Writes become slower.

4. Cache Pressure

Suppose:

RAM = 8 GB
Working Set = 100 GB

MongoDB constantly loads from disk.

Performance drops.

Storage Optimization
Use Proper Indexes

Good:

db.users.createIndex({
  email: 1
})

Avoid:

COLLSCAN
Keep Documents Small

Bad:

1 user document
10000 embedded comments

Good:

User Collection
Comments Collection
Reduce Index Count

Only create indexes that queries actually use.

Monitor:

db.collection.aggregate([
 { $indexStats: {} }
])
Increase RAM

Goal:

Working Set
<=
Available RAM

Most important MongoDB optimization.

Use Compression

WiredTiger already compresses data efficiently.

Reduces:

Disk Usage
Disk Reads
Disk Writes
Database Engineer Level Mental Model

Think of MongoDB storage as:

Client
 ↓
Query Engine
 ↓
WiredTiger
 ├─ Cache
 ├─ B+ Trees
 ├─ Journal (WAL)
 ├─ Compression
 └─ Checkpoints
 ↓
.wt Files
 ↓
Disk

For interviews, the most important storage-engine concepts are:

1. WiredTiger Cache
2. BSON Storage
3. B+ Tree Indexes
4. Journal (WAL)
5. Checkpoints
6. Compression
7. Working Set vs RAM
8. Collection Scan vs Index Scan
9. Disk I/O Bottlenecks
10. Memory Optimization

Once you're comfortable with these, the next advanced step is learning how WiredTiger pages are structured internally, page splits/merges, and how B+ Tree nodes are stored on disk, which moves you closer to database-engineering territory.