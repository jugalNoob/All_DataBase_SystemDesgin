3️⃣ Partitioning

Partitioning means:

👉 Split huge table into smaller parts.

Used in:

large-scale systems

millions/billions of rows

Problem Without Partitioning

Suppose:

logs table = 5 billion rows

Searching becomes slow.

Solution

Split table:

logs_2024
logs_2025
logs_2026

This is partitioning.

Types of Partitioning

| Type      | Meaning              |
| --------- | -------------------- |
| Range     | divide by ranges     |
| List      | divide by categories |
| Hash      | divide using hash    |
| Composite | mix multiple         |


Range Partition Example
CREATE TABLE orders (
   id INT,
   order_date DATE
) PARTITION BY RANGE(order_date);

Create Partitions

CREATE TABLE orders_2025

PARTITION OF orders

FOR VALUES FROM ('2025-01-01')

TO ('2026-01-01');

Flow

insert order
   ↓
database checks date
   ↓
stores in correct partition

Why Partitioning Helps

Instead of searching:

5 billion rows

Database searches only:

orders_2025

Huge performance improvement.

Real Systems Using Partitioning


| System    | Partition By |
| --------- | ------------ |
| logs      | date         |
| payments  | month/year   |
| analytics | region       |
| IoT data  | time         |


Partitioning vs Sharding

| Partitioning  | Sharding            |
| ------------- | ------------------- |
| inside one DB | across multiple DBs |
| logical split | physical split      |
