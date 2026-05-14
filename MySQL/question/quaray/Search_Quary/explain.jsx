Got it — you want PostgreSQL search queries (like MongoDB search) 🔥
I’ll show you all important ways to search, from basic → advanced.

🧠 1. Basic Search (Exact match)
SELECT * FROM users
WHERE email = 'jugal@gmail.com';


👉 MongoDB:

find({ email: "jugal@gmail.com" })

🧠 2. Pattern Search (LIKE / ILIKE)
SELECT * FROM users
WHERE name LIKE 'Jug%';


👉 Starts with "Jug"

SELECT * FROM users
WHERE name ILIKE '%jug%';


👉 Contains "jug" (case-insensitive)

🧠 3. Multiple Conditions
SELECT * FROM users
WHERE age > 20
  AND age < 30;


👉 MongoDB:

{ age: { $gt: 20, $lt: 30 } }

🧠 4. IN Search
SELECT * FROM users
WHERE age IN (20, 25, 30);


👉 MongoDB:

{ age: { $in: [20, 25, 30] } }

🧠 5. Range Search (BETWEEN)
SELECT * FROM users
WHERE age BETWEEN 20 AND 30;

🧠 6. JSON Search (Mongo-like 🔥)
SELECT * FROM users
WHERE data->>'city' = 'Delhi';


👉 data is JSONB column

🧠 7. Array Search
SELECT * FROM users
WHERE tags @> ARRAY['node'];


👉 Check if array contains value

🧠 8. Full-Text Search (VERY IMPORTANT 🔥)
SELECT * FROM users
WHERE to_tsvector(name) @@ to_tsquery('jug');


👉 Advanced search (like Google)

🧠 9. Sorting + Pagination
SELECT * FROM users
ORDER BY age DESC
LIMIT 10 OFFSET 0;


👉 MongoDB:

find().sort({ age: -1 }).limit(10).skip(0)

🧠 10. Combined Real Query 🔥
SELECT * FROM users
WHERE age BETWEEN 20 AND 30
  AND name ILIKE '%jug%'
  AND email LIKE '%@gmail.com'
ORDER BY age DESC
LIMIT 10 OFFSET 0;

⚠️ Performance Tip

❌ Slow:

WHERE name LIKE '%jug%'


✅ Fast:

WHERE name LIKE 'jug%'


👉 Because index works only with prefix

🚀 Final Answer

👉 “PostgreSQL supports multiple search queries using WHERE with operators (=, >, <), pattern matching (LIKE/ILIKE), IN, BETWEEN, JSON/array operators, and full-text search for advanced searching.”

🔥 Pro Insight

👉 For real apps:

Use LIKE for simple search
Use GIN + full-text for advanced search
Use indexes for performance