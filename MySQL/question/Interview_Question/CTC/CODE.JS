If you mean CTC (Cost to Company) and you want SQL queries to practice it, we can add a ctc column to your users table.

1. Add CTC
ALTER TABLE users
ADD COLUMN ctc INT;

Update some data:

UPDATE users SET ctc = 6 WHERE id = 1;
UPDATE users SET ctc = 8 WHERE id = 2;
UPDATE users SET ctc = 10 WHERE id = 3;
UPDATE users SET ctc = 4 WHERE id = 4;
UPDATE users SET ctc = 5 WHERE id = 5;
UPDATE users SET ctc = 7 WHERE id = 6;
UPDATE users SET ctc = 9 WHERE id = 7;
UPDATE users SET ctc = 5 WHERE id = 8;
UPDATE users SET ctc = 6 WHERE id = 9;

Here CTC is in lakhs/year.

2. CTC greater than average — Non-correlated
SELECT *
FROM users
WHERE ctc > (
    SELECT AVG(ctc)
    FROM users
);

Meaning:

Find employees whose CTC is greater than the average CTC of all employees.

The subquery works independently:

AVG(all CTC)
     ↓
average = ?
     ↓
ctc > average
3. CTC greater than department average — Correlated
SELECT *
FROM users u
WHERE ctc > (
    SELECT AVG(u2.ctc)
    FROM users u2
    WHERE u2.department_id = u.department_id
);

Meaning:

Find employees whose CTC is greater than the average CTC of their own department.

This is correlated because:

u2.department_id = u.department_id

The inner query uses the outer query's u.department_id.

4. CTC greater than ANY HR employee

HR is department 2.

SELECT *
FROM users
WHERE ctc > ANY (
    SELECT ctc
    FROM users
    WHERE department_id = 2
);

Meaning:

Find employees whose CTC is greater than at least one HR employee's CTC.

5. CTC greater than ALL HR employees
SELECT *
FROM users
WHERE ctc > ALL (
    SELECT ctc
    FROM users
    WHERE department_id = 2
);

Meaning:

Find employees whose CTC is greater than every HR employee's CTC.

6. Employees who have orders — EXISTS
SELECT *
FROM users u
WHERE EXISTS (
    SELECT 1
    FROM orders o
    WHERE o.user_id = u.id
);

Meaning:

Find employees/users who have at least one order.

Here:

o.user_id = u.id

makes it correlated.

Quick CTC practice
Requirement	SQL concept
CTC > company average	Non-correlated
CTC > department average	Correlated
CTC > ANY HR employee	ANY
CTC > ALL HR employees	ALL
User has an order	EXISTS

If you're preparing for SQL interviews, these 5 CTC queries are good practice because they cover the most important subquery patterns.