1️⃣ Single-Field Index

Index on one column.

PostgreSQL
CREATE INDEX idx_email

ON users(email);

MongoDB
db.users.createIndex({ email: 1 })

Query
SELECT *
FROM users
WHERE email = 'ram@gmail.com';

Fast because index exists.

Flow
query
  ↓
index lookup
  ↓
direct row access

Use Cases

login

email search

user lookup