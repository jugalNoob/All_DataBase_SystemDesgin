🔵 PostgreSQL (16–25)

16. What is PostgreSQL?

👉 Open-source relational 
database (SQL-based).

17. Difference between PostgreSQL and MySQL?


PostgreSQL → advanced features, JSON support
MySQL → simpler, faster for basic apps


18. What is a table?

👉 Structured data with rows and columns.


19. What is a primary key?

👉 Unique identifier for a row.


20. What is a foreign key?

👉 Links two tables together.


21. What is JOIN?

👉 Combine data from multiple tables.

Types:

INNER JOIN

LEFT JOIN

RIGHT JOIN

22. What is GROUP BY?

👉 Groups rows for aggregation.

23. What is HAVING?

👉 Filter after GROUP BY.

24. What are indexes in PostgreSQL?

👉 Improve query performance.

25. What are window functions?

👉 Perform calculations across rows:

ROW_NUMBER()
RANK()
SUM() OVER()
🔴 Advanced + System Design (26–30)
26. When to use MongoDB vs PostgreSQL?

👉 MongoDB:

logs
analytics
flexible schema

👉 PostgreSQL:

financial systems
transactions
strict consistency
27. How does MongoDB handle scalability?

👉 Through sharding + replica sets.

28. How does PostgreSQL handle scaling?

👉 Vertical scaling + read replicas.

29. Can we use both MongoDB and PostgreSQL in one system?

👉 Yes (polyglot persistence)

Example:

PostgreSQL → orders/payments
MongoDB → logs/activity/events
30. Design question:

👉 “Design an Instagram backend using MongoDB + PostgreSQL”

Expected answer:

PostgreSQL → users, followers
MongoDB → posts, comments, feeds
Kafka → events
Redis → caching
🧠 How to study this properly

Don’t just read.

👉 For each question:

write query
build small project
simulate real system