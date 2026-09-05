11. Find Users Created Today
SELECT *
FROM users
WHERE DATE(created_at) = CURRENT_DATE;


12. Find Latest Record
SELECT *
FROM employees
ORDER BY id DESC
LIMIT 1;
Question



Get the most recently inserted row.
13. Second Latest Record
SELECT *
FROM employees
ORDER BY id DESC
LIMIT 1 OFFSET 1;
Trick
OFFSET 0 → First row
OFFSET 1 → Second row
OFFSET 2 → Third row


SELECT name ,age FROM public.users
order BY age DESC
offset 1
LIMIT 5



14. Find Duplicate Email Records (Without Aggregation)
SELECT *
FROM users u1
WHERE EXISTS (
    SELECT 1
    FROM users u2
    WHERE u1.email = u2.email
    AND u1.id <> u2.id
);

This is considered a tricky interview query.

15. Employees With Same Salary
SELECT *
FROM employees e1
WHERE EXISTS (
    SELECT 1
    FROM employees e2
    WHERE e1.salary = e2.salary
    AND e1.id <> e2.id
);



16. Employees Not Assigned to Any Department
SELECT *
FROM employees
WHERE department_id IS NULL;

17. Find Users Whose Age Is Not 18



SELECT *
FROM users
WHERE age <> 18;

or

SELECT *
FROM users
WHERE age != 18;

18. Find Employees With Salary Greater Than Their Manager

SELECT e.*
FROM employees e
JOIN employees m
ON e.manager_id = m.id
WHERE e.salary > m.salary;

Very popular self-join question.

19. Find Orders Not Delivered
SELECT *
FROM orders
WHERE status <> 'DELIVERED';


20. Find Top 5 Oldest Employees
SELECT *
FROM employees
ORDER BY age DESC
LIMIT 5;
Most Asked Non-Aggregation SQL Topics
LIKE

IN

NOT IN

BETWEEN

IS NULL

IS NOT NULL


EXISTS
NOT EXISTS

ORDER BY
LIMIT
OFFSET
Self JOIN
Subquery

These are often asked before interviewers move on to aggregation, window functions, and advanced SQL. If you can write these comfortably, your SQL fundamentals are in good shape.