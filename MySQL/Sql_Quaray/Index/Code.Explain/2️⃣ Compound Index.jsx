2️⃣ Compound Index

Index on multiple columns.

PostgreSQL
CREATE INDEX idx_user_status
ON orders(user_id, status);
MongoDB
db.orders.createIndex({ user_id: 1, status: 1 })
Query
SELECT *
FROM orders
WHERE user_id = 10
AND status = 'completed';

Very fast.

Important Rule

Order matters.

Index:

(user_id, status)

Works well for:

✅ user_id
✅ user_id + status

Not ideal for:

❌ only status

Real Backend Usage
user_id + created_at

for:

timelines
feeds
order history