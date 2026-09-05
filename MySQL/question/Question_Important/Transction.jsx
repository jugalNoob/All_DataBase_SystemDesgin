21. ACID Properties
A

Atomicity

All or Nothing
C

Consistency

Valid State
I

Isolation

Transactions don't interfere
D

Durability

Data survives crash

22. What is a Transaction?
BEGIN;

UPDATE users
SET balance = balance - 100
WHERE id = 1;

UPDATE users
SET balance = balance + 100
WHERE id = 2;

COMMIT;
23. Explain Analyze

Checks query execution plan.

EXPLAIN ANALYZE
SELECT *
FROM users
WHERE email='test@gmail.com';

Used for performance tuning.

24. Most Asked SQL Interview Question

Find Second Highest Salary.

SELECT MAX(salary)
FROM employees
WHERE salary <
(
SELECT MAX(salary)
FROM employees
);