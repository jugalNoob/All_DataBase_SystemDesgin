🔥 Top Interview Questions on Constraints
1. What is a PRIMARY KEY?
Answer

A PRIMARY KEY uniquely identifies each row in a table.

Rules:

Unique values


Cannot be NULL

One primary key per table

CREATE TABLE users(
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

Example:


| id | name |
| -- | ---- |
| 1  | John |
| 2  | Mike |



❌ Not allowe


| id | name |
| -- | ---- |
| 1  | John |
| 1  | Mike |



2. What is a FOREIGN KEY?
Answer

A FOREIGN KEY creates a relationship between two tables.

CREATE TABLE departments(
    dept_id INT PRIMARY KEY
);

CREATE TABLE employees(
    emp_id INT PRIMARY KEY,
    dept_id INT,
    FOREIGN KEY(dept_id)
    REFERENCES departments(dept_id)
);
3. Difference: PRIMARY KEY vs FOREIGN KEY
PRIMARY KEY	FOREIGN KEY
Uniquely identifies row	References another table
Cannot be NULL	Can be NULL
One per table	Multiple allowed
Parent table	Child table
4. What is UNIQUE?
Answer

Prevents duplicate values.

CREATE TABLE users(
    email VARCHAR(100) UNIQUE
);

Valid:

email
a@gmail.com
b@gmail.com

Invalid:

email
a@gmail.com
a@gmail.com
5. Difference: PRIMARY KEY vs UNIQUE
PRIMARY KEY	UNIQUE
No NULL	Usually allows one NULL (DB-dependent)
One per table	Multiple allowed
Unique	Unique
6. What is NOT NULL?
Answer

Forces a column to always have a value.

CREATE TABLE users(
    name VARCHAR(50) NOT NULL
);

❌ Invalid:

INSERT INTO users(name)
VALUES(NULL);
7. What is CHECK?
Answer

Validates data before insertion.

CREATE TABLE users(
    age INT CHECK(age >= 18)
);

Valid:

INSERT INTO users VALUES(20);

Invalid:

INSERT INTO users VALUES(15);
8. What is DEFAULT?
Answer

Provides a default value when none is supplied.

CREATE TABLE users(
    status VARCHAR(20)
    DEFAULT 'ACTIVE'
);
INSERT INTO users(id)
VALUES(1);

Result:

id	status
1	ACTIVE
🔥 Most Asked JOIN Interview Questions
INNER JOIN

Returns matching rows from both tables.

SELECT *
FROM employees e
INNER JOIN departments d
ON e.dept_id = d.dept_id;
LEFT JOIN

Returns:

All rows from left table
Matching rows from right table
SELECT *
FROM employees e
LEFT JOIN departments d
ON e.dept_id = d.dept_id;
RIGHT JOIN

Returns:

All rows from right table
Matching rows from left table
SELECT *
FROM employees e
RIGHT JOIN departments d
ON e.dept_id = d.dept_id;
FULL JOIN

Returns:

Matching rows
Left-only rows
Right-only rows
SELECT *
FROM employees e
FULL JOIN departments d
ON e.dept_id = d.dept_id;
🔥 Real Project Questions
Find employees without a department
SELECT *
FROM employees e
LEFT JOIN departments d
ON e.dept_id = d.dept_id
WHERE d.dept_id IS NULL;
Find departments with no employees
SELECT *
FROM departments d
LEFT JOIN employees e
ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL;
Find duplicate emails
SELECT email,
       COUNT(*)
FROM users
GROUP BY email
HAVING COUNT(*) > 1;
Find orphan records

Employees whose department doesn't exist:

SELECT *
FROM employees e
LEFT JOIN departments d
ON e.dept_id = d.dept_id
WHERE d.dept_id IS NULL;
🎯 Top 10 SQL Topics Every Backend Developer Should Know
Joins
Constraints
Indexes
GROUP BY
HAVING
Subqueries
CTEs
Window Functions
Transactions (ACID)
Normalization

For Node.js backend interviews, Joins + Constraints + Indexes + Window Functions + Transactions are the highest-priority SQL topics after basic CRUD.


