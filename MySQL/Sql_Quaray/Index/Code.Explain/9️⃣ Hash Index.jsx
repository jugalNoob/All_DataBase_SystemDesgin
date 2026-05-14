9️⃣ Hash Index

Used for equality lookups.

PostgreSQL
CREATE INDEX idx_hash_email
ON users USING HASH(email);
Best For
WHERE email = 'abc@gmail.com'

Not good for:

❌ ranges
❌ sorting