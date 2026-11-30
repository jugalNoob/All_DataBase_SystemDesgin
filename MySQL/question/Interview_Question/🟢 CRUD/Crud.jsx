🟢 CRUD
INSERT
SELECT
UPDATE
DELETE
WHERE
ORDER BY
LIMIT
DISTINCT
OFFSET --> skip in mongodb 



SQL Interview Guide – Part 2 (CRUD Operations)

CRUD stands for:

C → Create (Insert new data)

R → Read (Retrieve data)

U → Update (Modify existing data)

D → Delete (Remove data)

Example table:

users

id	name	age	city
1	Jugal	26	Jammu
2	Rahul	24	Delhi
3	Aman	22	Mumbai


1. INSERT

INSERT is used to add 
new rows into a table.

Syntax

INSERT INTO users(name, age, city)

VALUES ('Amit', 25, 'Pune');

Before
id	name	age
1	Jugal	26
After
id	name	age
1	Jugal	26
2	Amit	25
Interview Answer

INSERT is used to add one or more new records into a table.

2. SELECT

SELECT retrieves data from a table.

Select all columns
SELECT * FROM users;

Output:

id	name	age	city
1	Jugal	26	Jammu
2	Rahul	24	Delhi
Select specific columns
SELECT name, age
FROM users;

Output:

name	age
Jugal	26
Rahul	24
Interview Answer

SELECT is used to fetch data from one or more tables.

3. UPDATE

UPDATE modifies existing records.

Example
UPDATE users
SET age = 27
WHERE id = 1;
Before
id	name	age
1	Jugal	26
After
id	name	age
1	Jugal	27


Update multiple columns
UPDATE users
SET age = 27,
    city = 'Chandigarh'
WHERE id = 1;
Interview Answer

UPDATE modifies existing data in a table.

4. DELETE

DELETE removes rows from a table.

Delete one row

DELETE FROM users


WHERE id = 2;

Before
id	name
1	Jugal
2	Rahul


After

id	name
1	Jugal

Delete all rows

DELETE FROM users;


This removes every row but keeps
 the table structure.

Interview Answer

DELETE removes one or more
 rows from a table.

5. WHERE

WHERE filters records based 
on a condition.

Example
SELECT *
FROM users
WHERE age > 24;

Output:

id	name	age
1	Jugal	26

Without WHERE:

SELECT * FROM users;

Returns all rows.

Interview Answer

WHERE filters rows that satisfy
 a specified condition.

6. ORDER BY

ORDER BY sorts the result.

Ascending (default)
SELECT *
FROM users
ORDER BY age ASC;

Output:

name	age
Aman	22
Rahul	24
Jugal	26


Descending
SELECT *
FROM users
ORDER BY age DESC;

Output:

name	age
Jugal	26
Rahul	24
Aman	22


Sort by multiple columns
SELECT *
FROM users
ORDER BY city ASC, age DESC;

SQL first sorts by city. If multiple rows have the same city, it sorts those rows by age.

Interview Answer

ORDER BY sorts query results in ascending (ASC) or descending (DESC) order.

7. LIMIT

LIMIT restricts the number of rows returned.

Example
SELECT *
FROM users
LIMIT 2;

Output:

id	name
1	Jugal
2	Rahul

Only the first two rows are returned.

Pagination Example

Page size = 10

SELECT *
FROM users
LIMIT 10 OFFSET 20;

This skips the first 20 rows and returns the next 10 rows (commonly used for page 3).

Note: LIMIT is supported in MySQL and PostgreSQL. In SQL Server, similar behavior is achieved using TOP or OFFSET ... FETCH.

Interview Answer

LIMIT restricts the maximum number of rows returned by a query.

8. DISTINCT

DISTINCT removes duplicate values.

Table
city
Jammu
Delhi
Jammu
Mumbai
Delhi

Query:

SELECT DISTINCT city

FROM users;

Output:

city
Jammu
Delhi
Mumbai

Without DISTINCT:

SELECT city


FROM users;

Output:

city
Jammu
Delhi
Jammu
Mumbai
Delhi
Multiple Columns


SELECT DISTINCT city, age

FROM users;

This removes duplicate city +
 age combinations.

Interview Answer

DISTINCT returns only unique values by removing duplicate rows from the selected columns.

CRUD Summary

Command	Purpose	Example

INSERT	Add new rows	INSERT INTO users(name) VALUES ('Jugal');
SELECT	Read data	SELECT * FROM users;
UPDATE	Modify existing rows	UPDATE users SET age=27 WHERE id=1;
DELETE	Remove rows	DELETE FROM users WHERE id=1;
WHERE	Filter rows	WHERE age > 25
ORDER BY	Sort results	ORDER BY age DESC
LIMIT	Restrict number of rows	LIMIT 10
DISTINCT	Return unique values	SELECT DISTINCT city FROM users;
Common Interview Questions


Q: What happens if you run UPDATE users SET age = 30;
 without a WHERE clause?


Answer: Every row in the users 


table will have age updated to 30.

Q: What happens if you run DELETE FROM users;
 without a WHERE clause?

Answer: All rows are deleted, but 
the table structure remains.


Q: Can ORDER BY sort by multiple
 columns?
Answer: Yes. For example:

SELECT *
FROM users
ORDER BY city ASC, age DESC;

Q: Does DISTINCT remove duplicate
 rows or duplicate values?

Answer: It returns unique combinations 
of the selected column(s). For a single 
column, it removes duplicate values in that column.