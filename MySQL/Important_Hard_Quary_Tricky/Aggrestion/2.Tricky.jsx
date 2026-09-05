11. Products Sold More Than 100 Times
SELECT product_id,
       COUNT(*) AS total_sales
FROM orders
GROUP BY product_id
HAVING COUNT(*) > 100;
12. Customers With More Than 3 Orders
SELECT customer_id,
       COUNT(*) AS total_orders
FROM orders
GROUP BY customer_id
HAVING COUNT(*) > 3;

Very common in e-commerce interviews.

13. Find Departments Having Exactly One Employee
SELECT department,
       COUNT(*) AS total
FROM employees
GROUP BY department
HAVING COUNT(*) = 1;
14. Find Departments Having No Duplicate Salaries
SELECT department
FROM employees
GROUP BY department
HAVING COUNT(DISTINCT salary) = COUNT(*);
Tricky Logic
All salaries are unique inside department.
15. Count Unique Cities
SELECT COUNT(DISTINCT city)
FROM users;
Interview Question
Difference between:

COUNT(city)

COUNT(DISTINCT city)

Answer:

COUNT(city)
→ Counts rows

COUNT(DISTINCT city)
→ Counts unique values
16. Find Duplicate Salaries
SELECT salary,
       COUNT(*) AS total
FROM employees
GROUP BY salary
HAVING COUNT(*) > 1;
17. Department With Highest Total Salary
SELECT department,
       SUM(salary) AS total_salary
FROM employees
GROUP BY department
ORDER BY total_salary DESC
LIMIT 1;
18. Top 3 Departments By Employee Count
SELECT department,
       COUNT(*) AS total
FROM employees
GROUP BY department
ORDER BY total DESC
LIMIT 3;
19. Month-wise Order Count
SELECT MONTH(order_date) AS month_no,
       COUNT(*) AS total_orders
FROM orders
GROUP BY MONTH(order_date);
20. Revenue Per Product
SELECT product_id,
       SUM(amount) AS revenue
FROM orders
GROUP BY product_id;


select  name,count(name) from public.users
group by name
having count(name) >= 1
