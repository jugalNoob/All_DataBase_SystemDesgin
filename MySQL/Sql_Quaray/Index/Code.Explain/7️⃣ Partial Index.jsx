7️⃣ Partial Index

Indexes only filtered rows.

PostgreSQL
CREATE INDEX idx_active_users
ON users(status)
WHERE status = 'active';
Meaning

Only active users indexed.

Smaller + faster index.

Real Usage
active orders only