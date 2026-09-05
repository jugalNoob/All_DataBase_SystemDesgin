1. Find a specific age
SELECT *
FROM users
WHERE age = 22;
2. Age greater than
SELECT *
FROM users
WHERE age > 20;
3. Age less than
SELECT *
FROM users
WHERE age < 30;
4. Greater than or equal
SELECT *
FROM users
WHERE age >= 30;
5. Less than or equal
SELECT *
FROM users
WHERE age <= 25;
6. Not equal
SELECT *
FROM users
WHERE age != 22;

or

SELECT *
FROM users
WHERE age <> 22;
7. IN
SELECT *
FROM users
WHERE age IN (18,22,30);
8. NOT IN
SELECT *
FROM users
WHERE age NOT IN (18,22,30);
9. BETWEEN
SELECT *
FROM users
WHERE age BETWEEN 20 AND 30;

Includes 20 and 30.

10. NOT BETWEEN
SELECT *
FROM users
WHERE age NOT BETWEEN 20 AND 30;