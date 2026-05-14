🧠 2. Query-Based Design (Cassandra Mindset)
👉 Core Idea

“First design query → then design table”

❌ SQL Thinking (Wrong)
SELECT * FROM users WHERE email = ?


Without email index → FAIL ❌

✅ Cassandra Thinking
CREATE TABLE users_by_email (
  email PRIMARY KEY,
  name TEXT
);


👉 Table is designed for query

🔥 Rule
1 query = 1 table

🧠 Interview Line

“Cassandra requires query-driven schema design, unlike relational databases.”