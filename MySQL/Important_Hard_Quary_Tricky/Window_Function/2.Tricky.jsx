11. Salary Difference From Previous Employee
SELECT
    name,
    salary,
    salary -
    LAG(salary) OVER (
        ORDER BY salary
    ) AS difference
FROM employees;

Real-world analytics question.

12. Latest Order Per User

Table:

user_id	order_date
1	2025-01-01
1	2025-05-01
2	2025-03-01
SELECT *
FROM (
    SELECT *,
           ROW_NUMBER() OVER (
               PARTITION BY user_id
               ORDER BY order_date DESC
           ) rn
    FROM orders
) t
WHERE rn = 1;
Question
Get latest order for every user.

Very common in backend interviews.