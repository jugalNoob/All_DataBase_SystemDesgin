1.0
select name , age,  count(*) from public.users
where age != 22
group by name ,age
Having count(age) > 1
order by age ASC



Great. If you want tricky SQL aggregation questions (without jumping into advanced window functions), these are the ones interviewers love.

1. Count Total Employees

SELECT COUNT(*) AS total_employees

FROM employees;

Question

How many employees are there?


2. Count Employees in Each Department

select  name, count(name) from public.users
group by name
HAVING count(name) >= 1
ORDER BY name ASC
limit 5

SELECT department,

       COUNT(*) AS total

FROM employees

GROUP BY department;

Output:

IT      10
HR       5
Sales    8



3. Departments Having More Than 5 Employees

SELECT department,
       COUNT(*) AS total
FROM employees
GROUP BY department
HAVING COUNT(*) > 5;


Tricky Interview Question


WHERE vs HAVING?

Answer:

WHERE  → before GROUP BY


HAVING → after GROUP BY


4. Average Salary Per Department


SELECT department,

       AVG(salary) AS avg_salary

FROM employees

GROUP BY department;


5. Highest Salary Per Department

SELECT department,

       MAX(salary) AS highest_salary

FROM employees

GROUP BY department;


6. Lowest Salary Per Department


SELECT department,

       MIN(salary) AS lowest_salary

FROM employees

GROUP BY department;


7. Total Salary Per Department


SELECT department,


       SUM(salary) AS total_salary
FROM employees
GROUP BY department;


8. Find Duplicate Emails


SELECT email,

       COUNT(*) AS total

FROM users


GROUP BY email


HAVING COUNT(*) > 1;


Most Asked Aggregation Question

Find duplicate records.

9. Departments With Average Salary > 50000

SELECT department,

       AVG(salary) AS avg_salary

FROM employees

GROUP BY department

HAVING AVG(salary) > 50000;


10. Count Male and Female Employees
SELECT gender,
       COUNT(*) AS total
FROM employees
GROUP BY gender;

Output:

Male      20
Female    15