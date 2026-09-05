Absolutely. The best way to learn this is to create one small database and practice both types on the same data.

We'll use 3 tables so you can practice single-table, multi-table, non-correlated, and correlated subqueries.

1. Create practice tables
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    salary INT,
    department_id INT REFERENCES departments(id)
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    amount INT
);
2. Insert data
Departments
INSERT INTO departments (name)
VALUES
('IT'),
('HR'),
('Finance'),
('Marketing');

Data:

id	name
1	IT
2	HR
3	Finance
4	Marketing
Users
INSERT INTO users (name, age, salary, department_id)
VALUES
('Jugal', 26, 50000, 1),
('Rahul', 30, 70000, 1),
('Amit', 40, 90000, 1),
('Karan', 22, 35000, 2),
('Raj', 28, 45000, 2),
('Mohan', 35, 60000, 2),
('Vikas', 32, 80000, 3),
('Arun', 25, 40000, 3),
('Ravi', 29, 55000, 4);

Data:

id	name	age	salary	department_id
1	Jugal	26	50000	1
2	Rahul	30	70000	1
3	Amit	40	90000	1
4	Karan	22	35000	2
5	Raj	28	45000	2
6	Mohan	35	60000	2
7	Vikas	32	80000	3
8	Arun	25	40000	3
9	Ravi	29	55000	4
Orders
INSERT INTO orders (user_id, amount)
VALUES
(1, 5000),
(1, 3000),
(2, 10000),
(3, 15000),
(4, 2000),
(5, 7000),
(6, 9000),
(7, 12000),
(8, 4000),
(9, 8000);
3. NON-CORRELATED SUBQUERY

Remember:

Subquery does NOT depend on outer query.

Practice 1 — Users older than average age
SELECT *
FROM users
WHERE age > (
    SELECT AVG(age)
    FROM users
);

First:

SELECT AVG(age)
FROM users;

Suppose average is approximately 29.67.

Then PostgreSQL effectively does:

SELECT *
FROM users
WHERE age > 29.67;

Result includes:

Rahul
Amit
Mohan
Vikas
Why non-correlated?

Because:

SELECT AVG(age)
FROM users

doesn't use anything from the outer query.

4. NON-CORRELATED — salary

Find users whose salary is greater than the average salary:

SELECT *
FROM users
WHERE salary > (
    SELECT AVG(salary)
    FROM users
);

Again:

Subquery
   ↓
AVG salary
   ↓
Outer query
   ↓
salary > average

No dependency.

5. NON-CORRELATED — multiple tables

Find users who belong to the IT department:

SELECT *
FROM users
WHERE department_id IN (
    SELECT id
    FROM departments
    WHERE name = 'IT'
);

This uses:

users
departments

But it's still non-correlated.

Why?

The subquery:

SELECT id
FROM departments
WHERE name = 'IT'

doesn't use anything from the outer users query.

6. CORRELATED SUBQUERY

Now the important part.

Find users whose salary is greater than the average salary of their own department.

SELECT *
FROM users u
WHERE salary > (
    SELECT AVG(u2.salary)
    FROM users u2
    WHERE u2.department_id = u.department_id
);

Look carefully:

WHERE u2.department_id = u.department_id

u belongs to the outer query.

u2 belongs to the inner query.

Therefore the subquery depends on the outer row.

IT

IT users:

User	Salary
Jugal	50,000
Rahul	70,000
Amit	90,000

IT average:

(50000 + 70000 + 90000) / 3
= 70000

So:

Jugal   50000 > 70000 ❌
Rahul   70000 > 70000 ❌
Amit    90000 > 70000 ✅

The database does the same conceptually for HR, Finance, etc.

7. See the correlation clearly

This is the outer query:

SELECT *
FROM users u

Imagine PostgreSQL is checking:

Jugal

Then the subquery becomes conceptually:

SELECT AVG(u2.salary)
FROM users u2
WHERE u2.department_id = 1;

Because Jugal's department is 1.

Then PostgreSQL checks Rahul:

Rahul
department_id = 1

Again:

SELECT AVG(u2.salary)
FROM users u2
WHERE u2.department_id = 1;

Then Mohan:

Mohan
department_id = 2

The subquery now works with department 2.

That's the correlation.

8. Another correlated example

Find users whose age is greater than their department's average age:

SELECT *
FROM users u
WHERE age > (
    SELECT AVG(u2.age)
    FROM users u2
    WHERE u2.department_id = u.department_id
);

Again:

u2.department_id = u.department_id

makes it correlated.

9. CORRELATED with Orders

Now we'll use another table.

Find users who have placed an order greater than the average order amount:

SELECT *
FROM users u
WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
      AND o.amount > 5000
);

This is correlated because:

o.user_id = u.id

u.id comes from the outer query.

10. Another correlated example

Find users whose total orders are greater than 10,000:

SELECT *
FROM users u
WHERE (
    SELECT COALESCE(SUM(o.amount), 0)
    FROM orders o
    WHERE o.user_id = u.id
) > 10000;

Here:

o.user_id = u.id

connects the inner query to the current outer user.

11. Practice table

Use this to remember:

Query	Tables	Correlated?	Why?
Average age	users	❌ No	Subquery independent
Average salary	users	❌ No	Subquery independent
IT department users	users + departments	❌ No	No outer reference
Salary > department average	users	✅ Yes	Uses u.department_id
Age > department average	users	✅ Yes	Uses u.department_id
User with order > 5000	users + orders	✅ Yes	Uses u.id
User's total orders > 10000	users + orders	✅ Yes	Uses u.id
12. Your practice exercises

Try these without looking at the answers first.

Easy — Non-correlated

Q1. Find users older than the average age.

SELECT *
FROM users
WHERE age > (
    -- your subquery
);

Q2. Find users earning more than average salary.

Q3. Find users who belong to the Finance department using a subquery.

Medium — Correlated

Q4. Find users whose salary is greater than their department's average salary.

Q5. Find users whose age is greater than their department's average age.

Q6. Find users who have at least one order greater than 5000.

Harder

Q7. Find users whose total order amount is greater than 10000.

Q8. Find users whose salary is greater than every salary in the HR department.

Q9. Find users whose salary is greater than the average salary of users who have placed an order.

The most important thing

Don't memorize:

one table = non-correlated
multiple tables = correlated

That's wrong.

Memorize this:

NON-CORRELATED
Subquery does NOT use outer query
                 ↓
SELECT ...
WHERE x > (
    SELECT ...
)


CORRELATED
Subquery DOES use outer query
                 ↓
SELECT ...
FROM users u
WHERE x > (
    SELECT ...
    FROM users u2
    WHERE u2.id = u.id
);

u.id, u.department_id, etc. appearing inside the subquery are the big clue that you're dealing with a correlated subquery.