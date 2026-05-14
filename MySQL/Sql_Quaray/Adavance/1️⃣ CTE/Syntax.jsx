1️⃣ CTE (Common Table Expression)

CTE means:

👉 Temporary named result set inside query.

Used to make complex queries clean and readable.

Syntax
WITH temp_name AS (
    SELECT ...
)
SELECT * FROM temp_name;
Example
users table



| id | name  | age |
| -- | ----- | --- |
| 1  | Ram   | 20  |
| 2  | Aman  | 35  |
| 3  | Shyam | 40  |



Query

WITH adults AS (
    SELECT * 
    FROM users
    WHERE age > 30
)

SELECT name, age
FROM adults;

Result

| name  | age |
| ----- | --- |
| Aman  | 35  |
| Shyam | 40  |


Flow
users table
   ↓
CTE creates temporary result
   ↓
main query uses it