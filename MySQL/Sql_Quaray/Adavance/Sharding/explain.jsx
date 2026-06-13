This is a very common system design interview topic.

Partitioning (Inside One Database)

Imagine you have one PostgreSQL server.

Without partitioning:

PostgreSQL Server
│
└── orders (5 Billion Rows)

Every query searches one giant table.

Example:

SELECT *
FROM orders
WHERE order_date >= '2025-01-01';

Database may need to scan a huge amount of data.

With Partitioning

Same database server:

PostgreSQL Server
│
└── orders
     │
     ├── orders_2024
     ├── orders_2025
     └── orders_2026

Query:

SELECT *
FROM orders
WHERE order_date >= '2025-01-01'
AND order_date < '2026-01-01';

PostgreSQL knows:

Need 2025 data only

So it searches:

orders_2025

instead of

orders_2024
orders_2025
orders_2026

This optimization is called partition pruning.

Easy Analogy

Library:

Without partitioning:

1 room
10 million books

Need a book from 2025:

Search entire room

With partitioning:

Room A → 2024 books
Room B → 2025 books
Room C → 2026 books

Need a 2025 book:

Go directly to Room B

Same server, same library.

Sharding (Across Multiple Databases)

Now data becomes too large for one server.

Instead of one database:

DB1
DB2
DB3

Split users across servers.

Example:

Users 1-1M     → DB1
Users 1M-2M    → DB2
Users 2M-3M    → DB3

Architecture:

Application
      │
      ▼
  Router
 ┌────┼────┐
 ▼    ▼    ▼
DB1  DB2  DB3

User:

userId = 1500000

Router sends request:

DB2
Sharding Example

Suppose:

300 Million Users

One database cannot handle:

CPU
RAM
Storage
Connections

Split:

Shard 1 → users 1-100M
Shard 2 → users 101M-200M
Shard 3 → users 201M-300M

Now load is distributed.

Difference
Partitioning
One Database Server
│
├── orders_2024
├── orders_2025
└── orders_2026
Same machine
Same database
Tables split internally

Think:

One house
Many rooms
Sharding
DB Server 1
DB Server 2
DB Server 3
Multiple machines
Multiple databases
Data split physically

Think:

Many houses
Each house stores some books
Real Company Example
PostgreSQL Partitioning

For logs:

logs_2024
logs_2025
logs_2026

Queries become faster because only relevant partitions are scanned.

User Sharding

For a social media app:

User 1-10M      → DB1
User 10M-20M    → DB2
User 20M-30M    → DB3

Application decides where to read/write.

Interview One-Liner

Partitioning:

Split a large table into smaller pieces inside the same database server for faster queries and easier maintenance.

Sharding:

Split data across multiple database servers to scale storage and traffic horizontally.

A quick memory trick:

Partitioning = One DB → Many Tables

Sharding = Many DBs → Split Data