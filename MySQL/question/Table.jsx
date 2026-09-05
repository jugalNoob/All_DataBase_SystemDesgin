| Type | Purpose      | Commands                |
| ---- | ------------ | ----------------------- |
| DQL  | Read         | SELECT                  |
| DML  | Data change  | INSERT, UPDATE, DELETE  |
| DDL  | Structure    | CREATE, ALTER, DROP     |
| DCL  | Permissions  | GRANT, REVOKE           |
| TCL  | Transactions | BEGIN, COMMIT, ROLLBACK |

Thought for a couple of seconds

Yes — you can make the flow a little bigger like this:

SQL Aggregation Flow

SELECT → choose columns or functions
FROM public.users → read data from table
WHERE → filter rows before grouping
GROUP BY → make groups
HAVING → filter groups after aggregation
ORDER BY → sort final result
LIMIT → show only a few rows

Common aggregation functions

COUNT(*) → count all rows
COUNT(age) → count non-NULL age values
MIN(age) → smallest age
MAX(age) → biggest age
AVG(age) → average age
SUM(age) → total of age values

Example query
SELECT name,
       COUNT(*) AS total_users,
       MIN(age) AS min_age,
       MAX(age) AS max_age,
       AVG(age) AS avg_age
FROM public.users
WHERE age IS NOT NULL
GROUP BY name
HAVING COUNT(*) > 1
ORDER BY total_users DESC;
Easy meaning
FROM public.users → take data from users table
WHERE age IS NOT NULL → remove empty ages first
GROUP BY name → make one group for each name
COUNT(*) → count how many rows in each group
MIN(age) → smallest age in that group
MAX(age) → biggest age in that group
AVG(age) → average age in that group
HAVING COUNT(*) > 1 → keep only names that appear more than once
Very short memory line

WHERE works on rows
GROUP BY makes groups
HAVING works on groups
MIN / MAX / AVG / COUNT give summary values