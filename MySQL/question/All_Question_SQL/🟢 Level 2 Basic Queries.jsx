Absolutely. Here are simple interview-ready answers for each Level 2 question, with examples.

🟢 MySQL Level 2 — Questions & Answers


1. How do you create a database?

Answer:

We use CREATE DATABASE to create a new database.

CREATE DATABASE company;

To use it:

USE company;


2. How do you create a table?

Answer:
We use CREATE TABLE and define the columns
 and their data types.


CREATE TABLE users (
    
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    age INT,
    email VARCHAR(100)
);

Here:

id → unique ID
name → user's name
age → user's age
email → user's email
3. How do you insert data?

Answer:
We use the INSERT INTO statement.

INSERT INTO users (name, age, email)
VALUES ('Jugal', 25, 'jugal@gmail.com');

Insert multiple records:

INSERT INTO users (name, age, email)
VALUES
('Jugal', 25, 'jugal@gmail.com'),
('Karan', 30, 'karan@gmail.com'),
('Anku', 22, 'anku@gmail.com');
4. How do you retrieve all records?

Answer:
We use SELECT *.

SELECT *
FROM users;

* means all columns.

5. What is the difference between these two queries?
SELECT *
FROM users;

and

SELECT name, age
FROM users;

Answer:

SELECT * returns all columns.

id | name | age | email

While:

SELECT name, age
FROM users;

returns only the selected columns.

name | age
Interview answer:

SELECT * retrieves all columns, while SELECT name, age retrieves only the specified columns.

6. How do you use WHERE?

Answer:
WHERE is used to filter records based on a condition.

Example:

SELECT *
FROM users
WHERE age > 25;

This returns users whose age is greater than 25.

Another example:

SELECT *
FROM users
WHERE name = 'Jugal';

It returns the user whose name is Jugal.

7. What is the difference between WHERE and HAVING?

Answer:

WHERE filters individual rows.
HAVING filters groups after GROUP BY.

Example WHERE:

SELECT *
FROM users
WHERE age > 25;

Example HAVING:

SELECT department, COUNT(*) AS total
FROM users
GROUP BY department
HAVING COUNT(*) > 5;
Easy way to remember:
WHERE  → filter rows
HAVING → filter groups
8. How does AND work in SQL?

Answer:
AND means both conditions must be true.

SELECT *
FROM users
WHERE age > 20
AND age < 30;

The user must satisfy:

age > 20
     AND
age < 30

So age can be 21–29.

9. How does OR work in SQL?

Answer:
OR means at least one condition must be true.

SELECT *
FROM users
WHERE city = 'Delhi'
OR city = 'Mumbai';

The user can be from:

Delhi OR Mumbai
10. What is LIKE?

Answer:
LIKE is used for pattern matching, usually with text.

Example:

SELECT *
FROM users
WHERE name LIKE 'J%';

This finds names starting with J.

Examples:

Jugal
John
James
11. What is the difference between % and _ in LIKE?
%

% means zero or more characters.

WHERE name LIKE 'J%'

Matches:

J
John
Jugal
James
_

_ means exactly one character.

WHERE name LIKE 'J_gal'

Could match:

Jugal

Because _ represents one character.

Easy memory:
% → many characters
_ → one character
12. How do you sort data using ORDER BY?

Answer:
ORDER BY is used to sort query results.

Ascending:

SELECT *
FROM users
ORDER BY age ASC;

ASC = smallest → largest.

Descending:

SELECT *
FROM users
ORDER BY age DESC;

DESC = largest → smallest.

Example with salary:

SELECT *
FROM employees
ORDER BY salary DESC;

This shows the highest salary first.

13. What is LIMIT?

Answer:
LIMIT is used to restrict the number of records returned.

SELECT *
FROM users
LIMIT 5;

Only the first 5 records are returned.

It is commonly used for pagination.

SELECT *
FROM users
LIMIT 10 OFFSET 20;

Meaning:

Skip 20 records
↓
Return next 10 records
14. How do you remove duplicate results using DISTINCT?

Answer:
DISTINCT removes duplicate values from the result.

Suppose:

city
---------
Delhi
Mumbai
Delhi
Jammu
Mumbai

Query:

SELECT DISTINCT city
FROM users;

Result:

Delhi
Mumbai
Jammu
Interview answer:

DISTINCT is used to return only unique values from the selected columns.

15. How do you update a record?

Answer:
We use UPDATE with SET and usually WHERE.

UPDATE users
SET age = 26
WHERE id = 1;

This changes the age of the user whose id is 1.

You can update multiple columns:

UPDATE users
SET age = 26,
    name = 'Jugal Sharma'
WHERE id = 1;

⚠️ Important: Always be careful with UPDATE without WHERE.

UPDATE users
SET age = 26;

This changes every user's age to 26.

16. How do you delete a record?

Answer:
We use DELETE FROM with WHERE.

DELETE FROM users
WHERE id = 5;

This deletes the user with id = 5.

⚠️ Without WHERE:

DELETE FROM users;

This deletes all rows from the table.


| Concept           | Meaning                     |
| ----------------- | --------------------------- |
| `CREATE DATABASE` | Create database             |
| `CREATE TABLE`    | Create table                |
| `INSERT`          | Add data                    |
| `SELECT`          | Read data                   |
| `WHERE`           | Filter rows                 |
| `AND`             | Both conditions true        |
| `OR`              | At least one condition true |
| `LIKE`            | Pattern matching            |
| `%`               | Zero or more characters     |
| `_`               | Exactly one character       |
| `ORDER BY`        | Sort data                   |
| `LIMIT`           | Limit results               |
| `DISTINCT`        | Remove duplicates           |
| `UPDATE`          | Modify data                 |
| `DELETE`          | Remove data                 |
| `GROUP BY`        | Create groups               |
| `HAVING`          | Filter groups               |
