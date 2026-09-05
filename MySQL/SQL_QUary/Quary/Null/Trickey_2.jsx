🔥 1. NULL comparison trap
SELECT *
FROM users
WHERE age = NULL;
❓ What is the output?

👉 Answer: 0 rows

💡 Why?

NULL = NULL is not TRUE, it is UNKNOWN.

🔥 2. Correct NULL check
SELECT *
FROM users
WHERE age IS NULL;
❓ What does it do?

👉 Returns all rows where age is missing.

🔥 3. NOT NULL vs != NULL
SELECT *
FROM users
WHERE age != NULL;
❓ Output?

👉 0 rows

💡 Why?

Any comparison with NULL becomes UNKNOWN.

🔥 4. COUNT vs NULL

Table:

age
10
NULL
20
SELECT COUNT(age) FROM users;
❓ Result?

👉 2

💡 Why?

COUNT(column) ignores NULL values.

🔥 5. COUNT(*)
SELECT COUNT(*) FROM users;
❓ Result?

👉 3

💡 Why?

Counts all rows including NULLs.

🔥 6. AVG ignores NULL
SELECT AVG(age) FROM users;
❓ What happens if age has NULL?

👉 NULL is ignored

Example:
age
10
20
NULL

Result = 15

🔥 7. NULL + number
SELECT 10 + NULL;
❓ Output?

👉 NULL

💡 Why?

Any arithmetic with NULL → NULL

🔥 8. NOT IN + NULL trap
SELECT *
FROM users
WHERE age NOT IN (20, 30);

Table:

age
20
25
NULL
❓ Result?

👉 Only 25, NOT NULL

💡 Why?

NULL NOT IN (...) becomes UNKNOWN → excluded.

🔥 9. OR + NULL confusion
SELECT *
FROM users
WHERE age > 20 OR age < 30;
❓ What happens?

👉 Almost all rows returned

💡 Why?

Because most values satisfy at least one condition.

🔥 10. CASE with NULL
SELECT
CASE
    WHEN NULL = NULL THEN 'YES'
    ELSE 'NO'
END;
❓ Output?

👉 NO

💡 Why?

NULL = NULL is UNKNOWN → ELSE runs.

⚡ BONUS (Very important interview trick)
❓ What is safer?
Option A:
WHERE age NOT IN (SELECT age FROM banned_users)
Option B:
WHERE NOT EXISTS (
  SELECT 1 FROM banned_users b
  WHERE b.age = users.age
)

👉 Answer: NOT EXISTS is safer

💡 Why?

NOT IN breaks if NULL exists in subquery.

🧠 Golden Rule (must remember)
NULL = unknown value

Anything with NULL:
→ = / != / > / <  → UNKNOWN
→ IS NULL / IS NOT NULL → works

If you want next level, I can give you: