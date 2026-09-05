1.
SELECT indexname, indexdef
FROM pg_indexes
WHERE tablename = 'users';




No. PostgreSQL supports many index types, not just single-column and multi-column indexes.

1. Single-Column Index

CREATE INDEX idx_users_age

ON users(age);

One column.

2. Multi-Column (Composite) Index


CREATE INDEX idx_users_age_email

ON users(age, email);

Multiple columns.

Other Important PostgreSQL Index Types


3. Unique Index

Prevents duplicates.

CREATE UNIQUE INDEX idx_users_email
ON users(email);

Used for:

Email
Username
Phone Number


4. Partial Index

Indexes only rows matching a condition.

CREATE INDEX idx_active_users
ON users(status)
WHERE status = 'ACTIVE';

Only ACTIVE users are indexed.

5. Expression Index

Index the result of a function.

CREATE INDEX idx_lower_email
ON users(LOWER(email));

Useful for case-insensitive search:

SELECT *
FROM users
WHERE LOWER(email) = 'jugal@gmail.com';



6. Full-Text Search Index (GIN)

For text searching.

CREATE INDEX idx_posts_search
ON posts
USING GIN(to_tsvector('english', content));

Search:

SELECT *
FROM posts
WHERE to_tsvector(content)
@@ to_tsquery('mongodb');



7. Hash Index

Optimized for equality lookups.

CREATE INDEX idx_email_hash
ON users USING HASH(email);

Good for:

WHERE email = 'abc@gmail.com'


8. BRIN Index

For huge tables with ordered data.

CREATE INDEX idx_logs_time
ON logs USING BRIN(created_at);

Common for:

Logs
Events
Analytics
Time-series data