SQL Interview Questions & Answers

1. What is the difference between


WHERE and HAVING?

Answer

WHERE filters rows before grouping.

SELECT *
FROM users
WHERE age > 18;

HAVING filters groups after GROUP BY.

SELECT country, COUNT(*)
FROM users
GROUP BY country
HAVING COUNT(*) > 5;
Easy Memory
WHERE  -> Row Filter
HAVING -> Group Filter

2. Difference Between DELETE, 

TRUNCATE, DROP

Command	Removes Data
Removes Table

DELETE	✅	❌

TRUNCATE	✅	❌

DROP	✅	✅

DELETE FROM users;

TRUNCATE TABLE users;

DROP TABLE users;




3. What is an Index?

Answer

An index helps SQL find
 data faster.

Without index:

1
2
3
4
5
...
100000

Database checks many rows.

With index:

Like a book index

Database jumps directly to the record.

CREATE INDEX idx_email

ON users(email);



4. Clustered vs Non-Clustered Index
Clustered

Data physically sorted.

1
2
3
4
5

Only one clustered index.

Non-Clustered

Separate lookup structure.

Many allowed.


5. What is a Primary Key?


Answer

Uniquely identifies each row.

CREATE TABLE users(
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

Cannot be:

NULL
Duplicate


6. What is a Foreign Key?
Answer

Creates relationship between tables.

CREATE TABLE orders(
    id INT,
    user_id INT,
    FOREIGN KEY(user_id)
    REFERENCES users(id)
);
Real Life
User -> Orders

One user can have many orders.


7. INNER JOIN

Returns matching rows only.

SELECT *
FROM users u
INNER JOIN orders o
ON u.id = o.user_id;


8. LEFT JOIN

Returns all rows from left table.

SELECT *
FROM users u
LEFT JOIN orders o
ON u.id = o.user_id;

Even users without orders appear.

9. What is a Subquery?

Query inside another query.

SELECT *
FROM employees
WHERE salary >
(
    SELECT AVG(salary)
    FROM employees
);



10. What is a CTE?

Temporary named result.

WITH emp AS
(
    SELECT *
    FROM employees
)
SELECT *

FROM emp;

Interview Line

CTE improves readability.
