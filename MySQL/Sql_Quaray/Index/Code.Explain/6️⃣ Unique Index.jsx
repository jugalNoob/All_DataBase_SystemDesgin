6️⃣ Unique Index

Prevents duplicates.

PostgreSQL

CREATE UNIQUE INDEX idx_unique_email

ON users(email);

MongoDB

db.users.createIndex(
   { email: 1 },
   { unique: true }
)
Prevents

❌ duplicate emails

Real Usage
email
username
phone number