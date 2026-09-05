Here are some advanced SQL interview queries that test JOIN, SUBQUERY, CTE, WINDOW FUNCTIONS, AGGREGATION, UPDATE, and DELETE.

Assume this table:

users
-----
id
name
city
salary
age
department
created_at
1. Second Highest Salary
Subquery
SELECT MAX(salary)
FROM users
WHERE salary < (
    SELECT MAX(salary)
    FROM users
);


2. Top 3 Highest Salaries

Window Function

SELECT *

FROM (

    SELECT *,
           DENSE_RANK() OVER(ORDER BY salary DESC) AS rnk
    FROM users
    
) t
WHERE rnk <= 3;


3. Duplicate Records
SELECT name, COUNT(*)
FROM users
GROUP BY name
HAVING COUNT(*) > 1;
4. Delete Duplicate Rows

Keep smallest ID.

DELETE FROM users
WHERE id NOT IN (
    SELECT MIN(id)
    FROM users
    GROUP BY name
);

Interviewers often ask this.

5. Employees Earning Above Department Average
SELECT *
FROM users u
WHERE salary >
(
    SELECT AVG(salary)
    FROM users
    WHERE department = u.department
);

Correlated subquery.

6. Running Total Salary
SELECT
    id,
    salary,
    SUM(salary)
    OVER(ORDER BY id)
    AS running_total
FROM users;
7. Highest Salary Per Department
SELECT *
FROM (
    SELECT *,
           ROW_NUMBER()
           OVER(
             PARTITION BY department
             ORDER BY salary DESC
           ) rn
    FROM users
) t
WHERE rn = 1;

Very common.

8. Find Users Joined In Last 30 Days
SELECT *
FROM users
WHERE created_at >= CURRENT_DATE - INTERVAL '30 days';
9. Update Salary By 10%
UPDATE users
SET salary = salary * 1.10
WHERE department = 'IT'
RETURNING *;
10. Update Using Another Table
UPDATE users u
SET salary = salary + b.bonus
FROM bonuses b
WHERE u.id = b.user_id;
11. Delete Users Without Orders
DELETE FROM users
WHERE id NOT IN
(
    SELECT user_id
    FROM orders
);
12. Find Nth Highest Salary

3rd Highest:

SELECT salary
FROM (
    SELECT salary,
           DENSE_RANK()
           OVER(ORDER BY salary DESC) rnk
    FROM users
) t
WHERE rnk = 3;
13. Find Gap Between Salaries
SELECT
   name,
   salary,
   LAG(salary)
   OVER(ORDER BY salary) prev_salary
FROM users;

Output:

salary  prev
1000    null
2000    1000
3000    2000
14. Find New Salary Difference
SELECT
    salary,
    salary - LAG(salary)
    OVER(ORDER BY salary)
    AS difference
FROM users;
15. Top Earner In Every City
WITH ranked AS
(
    SELECT *,
           ROW_NUMBER()
           OVER(
             PARTITION BY city
             ORDER BY salary DESC
           ) rn
    FROM users
)
SELECT *
FROM ranked
WHERE rn = 1;
16. Recursive CTE

Generate numbers 1-10

WITH RECURSIVE nums AS
(
    SELECT 1 AS n

    UNION ALL

    SELECT n + 1
    FROM nums
    WHERE n < 10
)
SELECT *
FROM nums;
17. Cities Having More Than 100 Users
SELECT city,
       COUNT(*) total
FROM users
GROUP BY city
HAVING COUNT(*) > 100;
18. Percentage Of Total Salary
SELECT
   name,
   salary,
   ROUND(
      salary * 100.0 /
      SUM(salary) OVER(),
      2
   ) AS percentage
FROM users;
19. Users Earning More Than Overall Average
SELECT *
FROM users
WHERE salary >
(
    SELECT AVG(salary)
    FROM users
);
20. Pagination
SELECT *
FROM users
ORDER BY id
LIMIT 10
OFFSET 20;

Page 3:

LIMIT 10
OFFSET 20
FAANG-Style Tricky Query

Find employees whose salary is greater than the previous employee in the same department.

SELECT *
FROM
(
    SELECT *,
           LAG(salary)
           OVER(
             PARTITION BY department
             ORDER BY salary
           ) prev_salary
    FROM users
) t
WHERE salary > prev_salary;

This combines:

Window Functions
Partitioning
Ranking Logic
Analytical Queries

These are the kinds of SQL questions frequently asked for backend, data engineering, and senior developer interviews.