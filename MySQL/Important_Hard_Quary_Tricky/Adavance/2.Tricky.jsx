6. Find Customers Without Orders
LEFT JOIN Trick
SELECT c.*
FROM customers c
LEFT JOIN orders o
ON c.id = o.customer_id
WHERE o.id IS NULL;
Question
Find customers who never placed an order.
7. Highest Salary in Each Department
SELECT department,
       MAX(salary) AS highest_salary
FROM employee
GROUP BY department;
8. Employees Sharing Same Salary
SELECT salary, COUNT(*)
FROM employee
GROUP BY salary
HAVING COUNT(*) > 1;
9. Running Total (Window Function)
SELECT
    id,
    amount,
    SUM(amount) OVER (
        ORDER BY id
    ) AS running_total
FROM sales;
Output
100
300
600
900
10. Rank Employees
SELECT
    name,
    salary,
    RANK() OVER (
        ORDER BY salary DESC
    ) AS rank_no
FROM employee;