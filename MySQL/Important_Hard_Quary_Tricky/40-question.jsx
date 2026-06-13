Here's a 40-question SQL interview set for freshers with short answers and examples.

1. What is SQL?

Answer:
SQL (Structured Query Language) is used to interact with relational databases.

SELECT * FROM users;
2. What is a Database?

Answer:
A collection of related data stored in an organized way.

Example:

users
orders
payments
3. What is a Table?

Answer:
A collection of rows and columns.

users

id | name | age
4. What is a Row?

Answer:
A single record.

1 | Jugal | 25
5. What is a Column?

Answer:
A field describing data.

name
age
city
6. What is a Primary Key?

Answer:
Uniquely identifies each row.

id INT PRIMARY KEY
7. What is a Foreign Key?

Answer:
Links one table to another.

user_id INT REFERENCES users(id)
8. Difference Between DELETE, DROP, TRUNCATE?

DELETE

DELETE FROM users;

Deletes rows.

TRUNCATE

TRUNCATE TABLE users;

Removes all rows faster.

DROP

DROP TABLE users;

Deletes table completely.

9. What is SELECT?
SELECT * FROM users;

Used to fetch data.

10. What is WHERE?
SELECT *
FROM users
WHERE age > 18;

Filters records.

11. What is ORDER BY?
SELECT *
FROM users
ORDER BY age DESC;

Sorts data.

12. ASC vs DESC?
ORDER BY age ASC
ORDER BY age DESC

Ascending vs Descending.

13. What is LIMIT?
SELECT *
FROM users
LIMIT 5;

Returns first 5 rows.

14. What is OFFSET?
SELECT *
FROM users
LIMIT 10 OFFSET 20;

Skips 20 rows.

15. What is DISTINCT?
SELECT DISTINCT city
FROM users;

Removes duplicates.

16. What is COUNT?
SELECT COUNT(*)
FROM users;

Counts rows.

17. What is SUM?
SELECT SUM(salary)
FROM users;

Adds values.

18. What is AVG?
SELECT AVG(salary)
FROM users;

Average value.

19. What is MAX?
SELECT MAX(salary)
FROM users;

Highest value.

20. What is MIN?
SELECT MIN(salary)
FROM users;

Lowest value.

21. What is GROUP BY?
SELECT city,
COUNT(*)
FROM users
GROUP BY city;

Groups records.

22. What is HAVING?
SELECT city,
COUNT(*)
FROM users
GROUP BY city
HAVING COUNT(*) > 5;

Filters grouped data.

23. Difference Between WHERE and HAVING?

WHERE

Before grouping.

HAVING

After grouping.

24. What is INNER JOIN?
SELECT *
FROM users u
INNER JOIN orders o
ON u.id = o.user_id;

Returns matching records.

25. What is LEFT JOIN?
SELECT *
FROM users u
LEFT JOIN orders o
ON u.id = o.user_id;

Returns all users.

26. What is RIGHT JOIN?
SELECT *
FROM users u
RIGHT JOIN orders o
ON u.id = o.user_id;

Returns all orders.

27. What is FULL JOIN?
SELECT *
FROM users u
FULL JOIN orders o
ON u.id = o.user_id;

Returns everything.

28. What is a Subquery?

Query inside another query.

SELECT *
FROM users
WHERE salary >
(
 SELECT AVG(salary)
 FROM users
);
29. What is a Correlated Subquery?

Uses outer query values.

SELECT *
FROM users u
WHERE salary >
(
 SELECT AVG(salary)
 FROM users
 WHERE department=u.department
);
30. What is a CTE?

Common Table Expression.

WITH adults AS
(
 SELECT *
 FROM users
 WHERE age > 18
)
SELECT *
FROM adults;
31. What is ROW_NUMBER?
SELECT *,
ROW_NUMBER()
OVER(ORDER BY salary DESC)
FROM users;

Unique ranking.

32. What is RANK?
SELECT *,
RANK()
OVER(ORDER BY salary DESC)
FROM users;

Allows gaps.

33. What is DENSE_RANK?
SELECT *,
DENSE_RANK()
OVER(ORDER BY salary DESC)
FROM users;

No gaps.

34. What is LAG?

Previous row value.

SELECT salary,
LAG(salary)
OVER(ORDER BY salary)
FROM users;
35. What is LEAD?

Next row value.

SELECT salary,
LEAD(salary)
OVER(ORDER BY salary)
FROM users;
36. How to Find Second Highest Salary?
SELECT MAX(salary)
FROM users
WHERE salary <
(
 SELECT MAX(salary)
 FROM users
);
37. How to Find Duplicates?
SELECT name,
COUNT(*)
FROM users
GROUP BY name
HAVING COUNT(*) > 1;
38. What is an Index?

Improves search speed.

CREATE INDEX idx_name
ON users(name);
39. What is a View?

Virtual table.

CREATE VIEW adults AS
SELECT *
FROM users
WHERE age > 18;
40. What is a Materialized View?

Stores query results physically.

CREATE MATERIALIZED VIEW city_stats AS
SELECT city,
COUNT(*)
FROM users
GROUP BY city;

Refresh:

REFRESH MATERIALIZED VIEW city_stats;
Top 10 Questions Asked Most Often
Primary Key vs Foreign Key
DELETE vs TRUNCATE vs DROP
WHERE vs HAVING
INNER vs LEFT JOIN
GROUP BY
Subquery
Second Highest Salary
Find Duplicates
Indexes
ROW_NUMBER vs RANK vs DENSE_RANK

If you're preparing for Node.js backend interviews, add MongoDB Aggregation, Redis, Kafka basics, and these 40 SQL questions, and you'll cover a large portion of typical fresher interview topics.