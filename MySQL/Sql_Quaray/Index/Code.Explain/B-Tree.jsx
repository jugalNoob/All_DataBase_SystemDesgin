B-Tree Index

Default index type.

Used internally by most DBs.

Best for:

✅ equality
✅ ranges
✅ sorting

Example
CREATE INDEX idx_age
ON users(age);

Uses B-Tree internally.

Real Backend Indexing Strategy
User Table
email → unique index
created_at → sorting index
status → partial index
Order Table
user_id + created_at

compound index.

Important Interview Problems
Problem 1
Slow login API

Solution:

CREATE INDEX idx_email
ON users(email);
Problem 2
Slow dashboard analytics

Solution:

compound indexes
materialized views
Problem 3
Huge logs table

Solution:

partitioning
TTL cleanup
How to Check Index Usage

PostgreSQL:

EXPLAIN ANALYZE
SELECT *
FROM users
WHERE email='ram@gmail.com';
Good Output
Index Scan
Bad Output
Seq Scan
Index Drawbacks

Indexes improve reads but slow writes.

Because every insert/update must update indexes.

Example
INSERT user
   ↓
table updated
   ↓
all indexes updated
Too Many Indexes Problem
Fast reads
Slow writes
More storage

Need balance.

Easy Memory Trick