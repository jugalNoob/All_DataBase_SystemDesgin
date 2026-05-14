CTE makes query cleaner.

Real Backend Usage

Analytics

WITH sales AS (
   SELECT user_id, SUM(amount) total
   FROM payments
   GROUP BY user_id
)

SELECT *
FROM sales
WHERE total > 10000;
Recursive CTE

Used for:

trees
folders
comments
org hierarchy

Example:

CEO
 ├── Manager
 │     ├── Employee