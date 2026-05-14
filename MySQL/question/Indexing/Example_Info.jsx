🔥 Example
CREATE INDEX idx_email ON users(email);


👉 Searching by email becomes fast ⚡

🧠 Types of Indexes in PostgreSQL
1️⃣ B-TREE (Default & MOST IMPORTANT 🔥)
CREATE INDEX idx_age ON users(age);


👉 Used for:

=
>
<
BETWEEN
ORDER BY
🧠 Example:
SELECT * FROM users WHERE age > 20;


👉 Uses B-tree index

2️⃣ UNIQUE INDEX
CREATE UNIQUE INDEX idx_email_unique ON users(email);


👉 Prevents duplicates + fast search

Same as:
email UNIQUE

3️⃣ COMPOSITE INDEX (Multi-column 🔥)
CREATE INDEX idx_name_age ON users(name, age);


👉 Works best when:

WHERE name = 'Jugal' AND age = 25;


⚠️ Order matters:

(name, age) works
(age, name) may not
4️⃣ HASH INDEX
CREATE INDEX idx_hash_email ON users USING HASH(email);


👉 Only for:

=

👉 Faster for equality, but limited use

5️⃣ GIN (VERY IMPORTANT for JSON/ARRAY 🔥)
CREATE INDEX idx_tags ON users USING GIN(tags);


👉 Used for:

JSONB
ARRAY
Example:
WHERE tags @> ARRAY['node']

6️⃣ GiST (Advanced 🔥)
CREATE INDEX idx_location ON places USING GiST(location);


👉 Used for:

Geospatial data
Range queries
7️⃣ FULL-TEXT INDEX (Search 🔥)
CREATE INDEX idx_search ON users USING GIN(to_tsvector('english', name));


👉 Used for:

Search like Google 🔍
8️⃣ PARTIAL INDEX
CREATE INDEX idx_active_users ON users(age)
WHERE age > 18;


👉 Index only subset of data

9️⃣ EXPRESSION INDEX
CREATE INDEX idx_lower_email ON users(LOWER(email));


👉 Used when:

WHERE LOWER(email) = 'test@gmail.com'
