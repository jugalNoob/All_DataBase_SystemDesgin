11. ROW_NUMBER()
SELECT
    name,
    salary,
    ROW_NUMBER() OVER (
        ORDER BY salary DESC
    ) AS row_num
FROM employee;
Tricky Interview Question
Difference between
ROW_NUMBER()
RANK()
DENSE_RANK()
12. Find Latest Order Per Customer
SELECT *
FROM (
    SELECT *,
           ROW_NUMBER() OVER (
               PARTITION BY customer_id
               ORDER BY order_date DESC
           ) rn
    FROM orders
) t
WHERE rn = 1;

Very common in real projects.

13. LAG()
SELECT
    month,
    sales,
    LAG(sales) OVER (
        ORDER BY month
    ) previous_month
FROM sales;
Question
Compare current row with previous row.
14. LEAD()
SELECT
    month,
    sales,
    LEAD(sales) OVER (
        ORDER BY month
    ) next_month
FROM sales;
Question
Compare current row with next row.
15. Top 3 Salaries Per Department
SELECT *
FROM (
    SELECT *,
           DENSE_RANK() OVER (
               PARTITION BY department
               ORDER BY salary DESC
           ) rnk
    FROM employee
) t
WHERE rnk <= 3;
Very Popular Interview Question
Top N records per group.