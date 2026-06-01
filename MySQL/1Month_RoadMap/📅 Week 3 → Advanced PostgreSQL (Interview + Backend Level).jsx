📅 Week 3 → Advanced PostgreSQL (Interview + Backend Level)

Focus: What companies actually expect 🔥

✅ Topics

Window functions:

ROW_NUMBER(), RANK(), PARTITION BY

Indexing (VERY IMPORTANT)

B-Tree index

Composite index

Query optimization

EXPLAIN ANALYZE

Transactions:

BEGIN, COMMIT, ROLLBACK

ACID properties

Normalization (1NF, 2NF, 3NF)

💻 Practice

SELECT name,

       RANK() OVER (ORDER BY salary DESC)
FROM employees;

🎯 Goal

👉 Understand how DB works internally