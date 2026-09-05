HAVING Example

Suppose you want only cities having more than 1 user.

SELECT city, COUNT(*) 
FROM users
GROUP BY city

HAVING COUNT(*) > 1;

Result:
| city   | count |
| ------ | ----- |
| Delhi  | 2     |
| Mumbai | 2     |



Real Meaning
HAVING COUNT(*) > 1

means:

👉 “After grouping, keep only groups where count is greater than 1”



WHERE vs HAVING Example

WHERE filters rows first

SELECT city, COUNT(*)

FROM users

WHERE age > 21

GROUP BY city;

First removes users with age ≤ 21
Then grouping happens.

HAVING filters groups after grouping

SELECT city, COUNT(*)

FROM users


GROUP BY city

HAVING COUNT(*) > 1;

First grouping happens
Then groups are filtered.

Real Backend Examples

1️⃣ Find active cities

SELECT city, COUNT(*) AS total_users

FROM users

GROUP BY city

HAVING COUNT(*) > 100;

Cities having more than 100 users.

2️⃣ Find products sold more than 50 times

SELECT product_id, COUNT(*) AS sales

FROM orders


GROUP BY product_id

HAVING COUNT(*) > 50;

3️⃣ Find users spending more than ₹10,000
SELECT user_id, SUM(amount) AS total
FROM payments
GROUP BY user_id
HAVING SUM(amount) > 10000;
Important Interview Point

❌ Wrong:

SELECT city, COUNT(*)
FROM users
HAVING COUNT(*) > 1;

Because HAVING usually works with GROUP BY.

Easy Memory Trick

WHERE → filter rows

GROUP BY → make groups

HAVING → filter groups

Full Example

SELECT city, AVG(age) AS average_age
FROM users
WHERE age > 18
GROUP BY city
HAVING AVG(age) > 25
ORDER BY average_age DESC;

Flow:

Remove age ≤ 18
Group by city
Calculate average age
Keep only average age > 25
Sort descending