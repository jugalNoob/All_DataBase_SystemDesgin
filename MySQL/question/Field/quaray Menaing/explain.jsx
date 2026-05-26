1️⃣ SELECT

Used to choose columns from a table.

Example
SELECT name FROM public.users;

Meaning:

👉 Show only name column.

* Meaning
SELECT * FROM public.users;

Meaning:

👉 Show ALL columns.

Example table:


| id | name | age |
| -- | ---- | --- |
| 1  | Ram  | 25  |



| id | name | age |
| -- | ---- | --- |
| 1  | Ram  | 25  |



2️⃣ WHERE

Used for filtering rows.

SELECT * FROM public.users
WHERE age > 20;

Meaning:

👉 Only show users whose age is greater than 20.


3️⃣ AND

Both conditions must be TRUE.

SELECT * FROM public.users
WHERE age > 20 AND city = 'Delhi';

Meaning:

✅ Age > 20
✅ City must be Delhi

Both required.

4️⃣ OR

At least one condition must be TRUE.

SELECT * FROM public.users
WHERE age > 20 OR city = 'Delhi';

Meaning:

👉 Either age > 20
OR city is Delhi.

5️⃣ AS

Used for alias (temporary name).

SELECT name AS username
FROM public.users;

Meaning:

name column will appear as username.

6️⃣ LIMIT

Used to restrict number of rows.

SELECT * FROM public.users
LIMIT 5;

Meaning:

👉 Show only first 5 rows.

7️⃣ IN

Used to match multiple values.

SELECT * FROM public.users


WHERE city IN ('Delhi', 'Mumbai');

Meaning:

👉 Show users from Delhi or Mumbai.

Same as:

WHERE city = 'Delhi'
OR city = 'Mumbai'


8️⃣ LIKE

Used for pattern searching.

SELECT * FROM public.users
WHERE name LIKE 'A%';

Meaning:

👉 Names starting with A.


| Pattern | Meaning       |
| ------- | ------------- |
| `'A%'`  | Starts with A |
| `'%A'`  | Ends with A   |
| `'%A%'` | Contains A    |



9️⃣ IS NULL

Checks empty/null values.

SELECT * FROM public.users
WHERE phone IS NULL;

Meaning:

👉 Users whose phone is empty.

🔟 CASE

Works like IF-ELSE.

SELECT name,
CASE
    WHEN age >= 18 THEN 'Adult'
    ELSE 'Minor'
END AS status
FROM public.users;

Meaning:

If age >= 18 → Adult
Otherwise → Minor
Full Real Example
SELECT name AS username, age
FROM public.users
WHERE age > 20
AND city IN ('Delhi', 'Mumbai')
AND phone IS NOT NULL
LIMIT 5;

Meaning step-by-step:

Select name and age
Rename name to username
Age must be > 20
City must be Delhi or Mumbai
Phone should not be empty
Show only 5 rows
Simple SQL Execution Order

Even though we write:

SELECT name
FROM users
WHERE age > 20;

Database internally processes roughly like:

1. FROM users
2. WHERE age > 20
3. SELECT name
4. LIMIT

So:

First table chosen
Then filtering
Then selecting columns
Then limiting rows

| Keyword  | Meaning             |
| -------- | ------------------- |
| SELECT   | Choose columns      |
| FROM     | Choose table        |
| WHERE    | Filter rows         |
| AND      | Both true           |
| OR       | Any one true        |
| AS       | Rename column       |
| LIMIT    | Restrict rows       |
| IN       | Multiple matching   |
| LIKE     | Pattern search      |
| IS NULL  | Empty value check   |
| ORDER BY | Sorting             |
| GROUP BY | Group data          |
| HAVING   | Filter grouped data |
| JOIN     | Combine tables      |
