SQL Interview Guide – Part 5 (Aggregation Functions)

Aggregation functions perform calculations on multiple rows and return one summarized result.

Sample Table: employees
id	name	department	salary
1	Jugal	IT	50000
2	Rahul	HR	40000
3	Aman	IT	60000
4	Neha	HR	45000
5	Priya	Sales	35000
1. What is an Aggregate Function?
Answer

An Aggregate Function performs a calculation on multiple rows and returns a single value.

Common aggregate functions:

COUNT()
SUM()
AVG()
MIN()
MAX()

Example:

SELECT COUNT(*)
FROM employees;

Output:

5
2. What is COUNT()?
Answer

COUNT() returns the number of rows.

Example 1: Count all rows
SELECT COUNT(*)
FROM employees;

Output:

5
Example 2: Count employees in IT
SELECT COUNT(*)
FROM employees
WHERE department = 'IT';

Output:

2
Interview Answer

COUNT() counts the number of rows that match a condition.

3. What is SUM()?
Answer

SUM() adds all numeric values.

Example
SELECT SUM(salary)
FROM employees;

Calculation:

50000
40000
60000
45000
35000
-------
230000

Output:

230000
Interview Answer

SUM() returns the total of a numeric column.

4. What is AVG()?
Answer

AVG() returns the average value.

Example
SELECT AVG(salary)
FROM employees;

Calculation:

230000 ÷ 5

= 46000

Output:

46000
Interview Answer

AVG() returns the average of a numeric column.

5. What is MIN()?
Answer

MIN() returns the smallest value.

Example
SELECT MIN(salary)
FROM employees;

Output:

35000

Employee:

Priya
Interview Answer

MIN() returns the minimum value in a column.

6. What is MAX()?
Answer

MAX() returns the largest value.

Example
SELECT MAX(salary)
FROM employees;

Output:

60000

Employee:

Aman
Interview Answer

MAX() returns the maximum value in a column.

7. What is GROUP BY?
Answer

GROUP BY groups rows having the same value into one group.

Example:

Employees:

name	department
Jugal	IT
Aman	IT
Rahul	HR
Neha	HR
Priya	Sales

Query:

SELECT department,
COUNT(*) AS totalEmployees
FROM employees
GROUP BY department;

Output:

department	totalEmployees
IT	2
HR	2
Sales	1
Sum salary department-wise
SELECT department,
SUM(salary) AS totalSalary
FROM employees
GROUP BY department;

Output:

department	totalSalary
IT	110000
HR	85000
Sales	35000
Interview Answer

GROUP BY groups rows with the same values so aggregate functions can be applied to each group.

8. What is HAVING?
Answer

HAVING filters grouped data.

Difference:

WHERE filters before grouping.
HAVING filters after grouping.

Example:

SELECT department,
COUNT(*) AS totalEmployees
FROM employees
GROUP BY department
HAVING COUNT(*) > 1;

Output:

department	totalEmployees
IT	2
HR	2

Sales is removed because it has only one employee.

Interview Answer

HAVING filters grouped records after the GROUP BY clause.

WHERE vs HAVING
WHERE

Filters rows first.

SELECT *
FROM employees
WHERE salary > 40000;

Output:

name	salary
Jugal	50000
Aman	60000
Neha	45000
HAVING

Filters groups.

SELECT department,
AVG(salary)
FROM employees
GROUP BY department
HAVING AVG(salary) > 45000;

Output:

department	AVG(salary)
IT	55000
Aggregate Functions Together
SELECT

COUNT(*) AS totalEmployees,

SUM(salary) AS totalSalary,

AVG(salary) AS averageSalary,

MIN(salary) AS minimumSalary,

MAX(salary) AS maximumSalary

FROM employees;

Output:

totalEmployees	totalSalary	averageSalary	minimumSalary	maximumSalary
5	230000	46000	35000	60000
GROUP BY with Multiple Columns
SELECT department,
salary,
COUNT(*)
FROM employees
GROUP BY department, salary;

Groups rows by the combination of department and salary.

Execution Order
FROM

↓

WHERE

↓

GROUP BY

↓

HAVING

↓

SELECT

↓

ORDER BY

↓

LIMIT