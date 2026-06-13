1. Second Highest Salary
Employee
id	name	salary
1	A	1000
2	B	2000
3	C	3000
Query
SELECT MAX(salary) AS second_highest
FROM employee
WHERE salary < (
    SELECT MAX(salary)
    FROM employee
);
Interview Question
Find second highest salary without LIMIT.
2. Third Highest Salary
SELECT MAX(salary)
FROM employee
WHERE salary < (
    SELECT MAX(salary)
    FROM employee
    WHERE salary < (
        SELECT MAX(salary)
        FROM employee
    )
);
3. Employees Earning Above Average
SELECT *
FROM employee
WHERE salary > (
    SELECT AVG(salary)
    FROM employee
);
Question
Find employees whose salary is greater than company average.
4. Duplicate Emails

Table:

id	email
1	a@gmail.com
2	a@gmail.com
3	b@gmail.com

Query:

SELECT email, COUNT(*)
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

Very common.

5. Delete Duplicate Records
DELETE e1
FROM employee e1
JOIN employee e2
ON e1.email = e2.email
AND e1.id > e2.id;
Question
Keep first record, delete duplicates.