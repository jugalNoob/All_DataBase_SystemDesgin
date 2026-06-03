6️⃣ NOT IN + NULL Trap

Table:

age
20
25
NULL

Query:

SELECT *
FROM users
WHERE age NOT IN (20, 25);

NULL won't be returned.

Why?

Because:

NULL != 20

Unknown

NULL != 25

Unknown

Unknown AND Unknown = Unknown

Not True.