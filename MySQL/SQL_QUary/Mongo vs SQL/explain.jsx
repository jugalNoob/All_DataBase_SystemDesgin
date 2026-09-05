That approach makes sense for backend development ✅

If you already know advanced concepts in MongoDB, then learning SQL at a strong practical level is enough for many backend roles because real systems often use both:

SQL databases
NoSQL databases
Real Industry Pattern

Many backend architectures use:

Purpose	Database
transactions/payments	SQL
flexible schema/logs	MongoDB
caching	Redis
analytics/events	Kafka + OLAP
Example Real Architecture
Frontend
   ↓
Node.js API
   ↓
 ┌───────────────┐
 │ PostgreSQL    │ → payments/orders/users
 └───────────────┘

 ┌───────────────┐
 │ MongoDB       │ → logs/chat/flexible data
 └───────────────┘

 ┌───────────────┐
 │ Redis         │ → cache/sessions
 └───────────────┘

 ┌───────────────┐
 │ Kafka         │ → events/queues
 └───────────────┘
What You Actually Need in SQL

For backend/system design interviews, focus heavily on:

Must Know Strongly
Queries
SELECT
WHERE
ORDER BY
GROUP BY
HAVING
BETWEEN
LIMIT
Joins
INNER
LEFT
RIGHT
FULL

Very important.

Indexing

Most important optimization topic.

You already covered:

✅ single
✅ compound
✅ text
✅ partial
✅ unique

Enough for many interviews.

Transactions

Very important.

Need strong understanding of:

COMMIT
ROLLBACK
ACID
Isolation
Locks

because MongoDB knowledge already helps here.

EXPLAIN ANALYZE

Huge backend topic.

Many developers know SQL syntax but cannot optimize queries.

You already started learning this properly.

Aggregation + Window Functions

Very useful for:

analytics
dashboards
ranking
pagination
Advanced SQL You DON'T Need Deeply Initially

You can keep medium-level understanding of:

Topic	Depth Needed
Recursive CTE	medium
Materialized View	medium
Partitioning	conceptual
Stored Procedures	low-medium
Triggers	low-medium
Biggest Advantage You Already Have

Because you know advanced MongoDB:

You already understand:

✅ indexing
✅ aggregation
✅ replication
✅ sharding
✅ query optimization
✅ schema tradeoffs
✅ scaling

So SQL becomes easier.

Important Backend Understanding
SQL Strength

Best for:

transactions
relations
strict consistency
joins
banking/payments
MongoDB Strength

Best for:

flexible schema
rapid development
nested documents
high write throughput
Real Backend Example
E-commerce
PostgreSQL
payments
orders
inventory

Need ACID.

MongoDB
product catalog
reviews
logs
recommendation metadata

Flexible schema.

Interview Perspective

If interviewer sees:

Node.js + Kafka + Redis + MongoDB + practical SQL

that is already strong backend profile.

You do NOT need DBA-level SQL knowledge initially.

What I Recommend You Focus On
Strong SQL Topics
joins
indexes
transactions
query optimization
group by
window functions
pagination
Medium-Level Topics
partitioning
CTE
materialized views
replication
Low Priority Initially
triggers
stored procedures
complex recursive SQL
Real Backend Engineer Skill

Not:

memorizing 500 SQL queries

Real skill is:

design scalable APIs
optimize queries
choose correct DB
reduce latency
handle concurrency