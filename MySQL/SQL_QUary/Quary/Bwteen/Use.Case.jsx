Backend Example
API Filter
SELECT *
FROM transactions
WHERE amount BETWEEN 1000 AND 10000;

Used in:

banking apps
reports
analytics dashboards
Easy Memory Trick
BETWEEN = inside range




Real Use Cases
Orders in January
SELECT *
FROM orders
WHERE created_at BETWEEN '2025-01-01' AND '2025-01-31';
Salary Range
SELECT *
FROM employees
WHERE salary BETWEEN 50000 AND 100000;
Product Price Filter
SELECT *
FROM products
WHERE price BETWEEN 1000 AND 5000;

Used in:

Amazon
Flipkart
e-commerce filters
NOT BETWEEN

Opposite of BETWEEN.

SELECT *
FROM users
WHERE age NOT BETWEEN 18 AND 30;

Meaning:

age < 18 OR age > 30
BETWEEN vs AND

These are same:

Using BETWEEN
WHERE age BETWEEN 18 AND 30
Using AND
WHERE age >= 18
AND age <= 30