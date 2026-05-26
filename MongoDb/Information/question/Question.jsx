MongoDB + Distributed Systems Interview Questions & Answers

(Basic → Advanced → FAANG/System Design Level)

1. What is MongoDB?

MongoDB is a NoSQL document database that stores data in BSON documents instead of rows and tables.

Features:

Flexible schema
Horizontal scaling
High availability
Fast development
JSON-like documents

Example:

{
  name: "Jugal",
  age: 22,
  skills: ["Node.js", "MongoDB"]
}
2. Difference Between SQL and MongoDB?



| SQL              | MongoDB              |
| ---------------- | -------------------- |
| Table            | Collection           |
| Row              | Document             |
| Fixed schema     | Flexible schema      |
| JOIN heavy       | Embedded documents   |
| Vertical scaling | Horizontal scaling   |
| ACID strong      | Flexible consistency |





3. What is BSON?

BSON means:

Binary JSON

MongoDB stores documents internally in BSON format.

Advantages:

Faster parsing
Supports binary data
Supports date types
Efficient storage
4. What is a Collection?

A collection is similar to a table in SQL.

Example:

users
posts
orders
5. What is a Document?

A document is a single record in MongoDB.

Example:

{
  _id: ObjectId(),
  username: "jugal",
  email: "jugal@gmail.com"
}
6. What is _id in MongoDB?

Every MongoDB document has:

_id

It is:

unique
primary key
automatically indexed
7. What is Indexing?

Indexes improve query performance.

Without index:

COLLSCAN

With index:

IXSCAN

Example:

db.users.createIndex({ email: 1 })
8. What is COLLSCAN vs IXSCAN?
COLLSCAN	IXSCAN
Full collection scan	Uses index
Slow	Fast
CPU heavy	Optimized
Bad for large DB	Good for scale
9. What is a Compound Index?

Index on multiple fields.

Example:

db.users.createIndex({
  age: 1,
  city: 1
})

Useful for:

find({ age: 20, city: "Delhi" })
10. What is a Covered Query?

When MongoDB returns data directly from index without touching documents.

Very fast.

Example:

db.users.find(
  { age: 20 },
  { age: 1, _id: 0 }
)
11. What is Replication?

Replication copies data from:

Primary → Secondary

Purpose:

High availability
Backup
Read scaling
Failover
12. What is Replica Set?

A group of MongoDB servers.

Example:

1 Primary
2 Secondary

If primary fails:

Election happens
New primary selected
13. What is Oplog?

Oplog means:

Operation Log

Secondaries replicate changes from oplog.

14. What Happens if Primary Fails?

MongoDB starts:

Election process

A secondary becomes new primary.

Clients reconnect automatically.

15. What is Sharding?

Sharding distributes data across multiple servers.

Used for:

Huge datasets
High traffic
Horizontal scaling
16. Components of Sharding?
Component	Purpose
Shard	Stores data
Config Server	Metadata
Mongos	Query router
17. What is Shard Key?

Field used to distribute data.

Example:

userId
email
region

Good shard key:

high cardinality
evenly distributed
18. Bad Shard Key Example?

Bad:

country
status
gender

Why?

uneven distribution
hotspot shard problem
19. What is Replication Lag?

Delay between:

Primary write
Secondary sync

Causes:

network latency
high write traffic


20. What is Read Concern?

Controls consistency of reads.

Examples:

local
majority
linearizable
21. What is Write Concern?

Controls write acknowledgment.

Example:

{ w: "majority" }

Means:
majority nodes confirm write.

22. What is Majority Consistency?

Read/write acknowledged by majority nodes.

Safer but slower.

23. What is Linearizable Read?

Strongest consistency.

Always latest committed data.

Used in:

payments
banking
critical systems
24. What is Eventual Consistency?

Eventually all replicas become consistent.

Temporary stale reads possible.

Used in:

social media
feeds
analytics
25. What is CAP Theorem?

Distributed systems can only guarantee 2:

C	Consistency
A	Availability
P	Partition Tolerance

Normally systems choose:

CP or AP
26. What is Concurrency?

Multiple operations happening simultaneously.

Problems:

race condition
deadlock
dirty writes
27. What is Race Condition?

Two operations update same data simultaneously.

Example:

Two users buying last product
28. How to Prevent Race Conditions?

Methods:

transactions
optimistic locking
distributed locking
atomic updates
29. What is Optimistic Locking?

Assumes conflicts are rare.

Uses:

version field

Update only if version matches.

30. What is Pessimistic Locking?

Locks resource before update.

Prevents simultaneous access.

31. What is Deadlock?

Two transactions waiting for each other forever.

Example:

A waits for B
B waits for A
32. What is Distributed Locking?

Lock shared across servers.

Often implemented using:

Redis
33. What is Idempotency?

Same request executed multiple times gives same result.

Critical in:

payments
retries
Kafka consumers
34. Example of Idempotency?

Without idempotency:

Retry payment → double payment

With idempotency:

Only one payment processed
35. What is CQRS?

CQRS means:

Command Query Responsibility Segregation

Separate:

Write system
Read system
36. Why Use CQRS?

Benefits:

scalable reads
optimized queries
independent scaling

Used in:

large systems
analytics
feeds
37. What is Event Sourcing?

Store events instead of current state.

Example:

MoneyDeposited
MoneyWithdrawn

Current balance rebuilt from events.

38. What is Backpressure?

System slows incoming traffic when overloaded.

Prevents crashes.

39. What is Load Shedding?

Dropping low-priority traffic during overload.

Example:

Reject analytics requests
Keep payment requests
40. What is Traffic Shaping?

Control request flow rate.

Example:

100 requests/sec
41. What is Bulkhead Pattern?

Isolates failures.

Example:

Email service failure
should not crash payments
42. What is Polyglot Persistence?

Using multiple databases together.

Example:

Use Case	DB
Cache	Redis
Search	Elasticsearch
Transactions	PostgreSQL
Flexible schema	MongoDB
43. What is Aggregation Pipeline?

MongoDB data processing pipeline.

Stages:

$match
$group
$project
$sort
$lookup
44. What is $lookup?

MongoDB JOIN equivalent.

Example:

$lookup

Combines collections.

45. What is $facet?

Runs multiple pipelines together.

Useful for:

analytics
dashboards
46. What is Pagination?

Loading data in chunks.

Types:

offset pagination
cursor pagination
keyset pagination
47. Why Cursor Pagination Better?

Offset pagination becomes slow at scale.

Cursor pagination:

faster
scalable
consistent
48. What is Schema Evolution?

Changing schema without downtime.

Example:

Add new field gradually
49. What is Zero Downtime Migration?

Migration without stopping system.

Methods:

shadow deployment
rolling update
backward compatibility
50. Explain MongoDB Write Path

Flow:

Client
→ Query Engine
→ WiredTiger Cache
→ Journal/WAL
→ Disk
→ Oplog
→ Secondary Replication
51. What is WiredTiger?

MongoDB storage engine.

Features:

compression
caching
concurrency control
52. What is WAL?

WAL means:

Write Ahead Log

Ensures crash recovery.

53. What is MVCC?

Multi-Version Concurrency Control.

Allows:

readers and writers simultaneously

Without blocking.

54. What is Observability?

Understanding system behavior using:

logs
metrics
traces
monitoring
55. What Metrics Monitor MongoDB?

Important:

query latency
slow queries
replication lag
cache hit ratio
disk IOPS
CPU
memory
56. Why Secondary Reads Dangerous?

Can return stale data.

Bad for:

payments
inventory
banking
57. What is Hotspot Shard?

One shard receives most traffic.

Causes:

uneven shard key
bottleneck
58. How Instagram Feed Scales?

Uses:

fanout
caching
precomputed feeds
distributed storage
async workers
59. How Netflix Watch History Scales?

Uses:

partitioning
event streaming
append-only writes
distributed storage
60. Difference Between Kafka and MongoDB Oplog?
Kafka	Oplog
Event streaming platform	Replication log
Long retention	Limited size
Multiple consumers	Replica sync
Distributed messaging	MongoDB internal
61. What Happens During High Traffic?

Systems use:

caching
batching
queues
sharding
load balancing
autoscaling
62. What Causes Database Bottlenecks?

Common causes:

missing indexes
huge scans
bad schema
N+1 queries
high writes
lock contention
63. How Detect Slow Queries?

Use:

explain("executionStats")

and:

db.currentOp()
64. What is a Production-Level MongoDB Architecture?

Typical flow:

Users
→ Load Balancer
→ Node.js API
→ Redis Cache
→ MongoDB Cluster
→ Kafka/BullMQ
→ Analytics/Search
65. What Makes a Senior Backend Engineer?

Ability to handle:

scaling
failures
consistency
distributed systems
observability
performance optimization
production debugging
architecture tradeoffs