POST Side (Write Overload)

When too many writes hit database.

100k writes/minute

Database starts struggling.

1. Validation

Reject bad requests before DB.

Bad:

Invalid Email
 ↓
MongoDB

Good:

Invalid Email
 ↓
Validation Layer
 ↓
Rejected

Database workload reduced.

2. Bloom Filter

Used to avoid unnecessary DB lookups.

Example:

Check username exists?

Without Bloom Filter:

Every request
 ↓
Database

With Bloom Filter:

Bloom Filter
 ↓
Maybe Exists → DB
Definitely Not Exists → Reject

Used in:

Google
Facebook
Redis
Cassandra



3. Batching

Instead of:

1000 writes
 ↓
1000 DB calls

Use:

1000 writes
 ↓
Batch
 ↓
1 bulkWrite()

MongoDB:

collection.bulkWrite([...])

Reduces connections and disk I/O.

4. Kafka

Best solution for write spikes.

Without Kafka:

User
 ↓
MongoDB

100k requests can overload DB.

With Kafka:

User
 ↓
API
 ↓
Kafka
 ↓
Consumer
 ↓
MongoDB

Benefits:

Traffic smoothing
Backpressure handling
Retry support
Decoupling
High throughput