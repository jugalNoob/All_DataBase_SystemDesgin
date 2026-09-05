SQL Interview Guide – Part 4 (Joins)
Sample Tables
users
id	name	city
1	Jugal	Jammu
2	Rahul	Delhi
3	Aman	Mumbai
4	Neha	Pune
orders
id	user_id	product
101	1	Laptop
102	2	Mobile
103	2	Keyboard
104	5	Mouse

Relationship:

users
+----+--------+
| id | name   |
+----+--------+
| 1  | Jugal  |
| 2  | Rahul  |
| 3  | Aman   |
| 4  | Neha   |
+----+--------+

orders
+-----+---------+----------+
| id  | user_id | product  |
+-----+---------+----------+
|101  |    1    | Laptop   |
|102  |    2    | Mobile   |
|103  |    2    | Keyboard |
|104  |    5    | Mouse    |
+-----+---------+----------+
1. What is a JOIN?
Answer

A JOIN is used to combine rows from two or more tables based on a related column.

Usually, the relation is made using a Primary Key and a Foreign Key.

Example:

SELECT *

FROM users

JOIN orders

ON users.id = orders.user_id;

2. What is INNER JOIN?
Answer

INNER JOIN returns only the matching rows from both tables.

If there is no match, that row is not returned.

Syntax
SELECT users.name,
       orders.product
FROM users
INNER JOIN orders
ON users.id = orders.user_id;
Output
name	product
Jugal	Laptop
Rahul	Mobile
Rahul	Keyboard

Notice:

Aman is missing (no order)
Neha is missing (no order)
Mouse is missing (user_id = 5 doesn't exist)
Diagram
Users        Orders

   ○──────○

Only Common Data
Interview Answer

INNER JOIN returns only the rows that have matching values in both tables.

3. What is LEFT JOIN?
Answer

LEFT JOIN returns:

All rows from the left table
Matching rows from the right table
If no match exists, NULL is returned.
Syntax
SELECT users.name,
       orders.product
FROM users
LEFT JOIN orders
ON users.id = orders.user_id;
Output
name	product
Jugal	Laptop
Rahul	Mobile
Rahul	Keyboard
Aman	NULL
Neha	NULL
Diagram
Users        Orders

████████○

Everything from LEFT table
Interview Answer

LEFT JOIN returns all records from the left table
 and matching records from the right table.
  If no match exists, NULL values are returned for the right table.

4. What is RIGHT JOIN?
Answer

RIGHT JOIN returns:

All rows from the right table
Matching rows from the left table
If no match exists, NULL is returned.
Syntax
SELECT users.name,
       orders.product
FROM users
RIGHT JOIN orders
ON users.id = orders.user_id;
Output
name	product
Jugal	Laptop
Rahul	Mobile
Rahul	Keyboard
NULL	Mouse
Diagram
Users        Orders

○████████

Everything from RIGHT table
Interview Answer

RIGHT JOIN returns all records from the right table and matching records from the left table. If there is no match, NULL values are returned for the left table.

5. What is FULL OUTER JOIN?
Answer

FULL OUTER JOIN returns:

All rows from the left table
All rows from the right table
Matching rows are merged
Non-matching rows contain NULL values
Syntax (PostgreSQL)
SELECT users.name,
       orders.product
FROM users
FULL OUTER JOIN orders
ON users.id = orders.user_id;
Output
name	product
Jugal	Laptop
Rahul	Mobile
Rahul	Keyboard
Aman	NULL
Neha	NULL
NULL	Mouse
Diagram
Users        Orders

████████████

Everything
Interview Answer

FULL OUTER JOIN returns all rows from both tables. Matching rows are combined, while non-matching rows contain NULL values.

Note: MySQL does not support FULL OUTER JOIN directly. It is usually simulated using LEFT JOIN UNION RIGHT JOIN.

6. What is CROSS JOIN?
Answer

CROSS JOIN returns the Cartesian Product.

Every row of the first table is combined with every row of the second table.

Example Tables

Colors

color
Red
Blue

Sizes

size
S
M
Query
SELECT *
FROM colors
CROSS JOIN sizes;
Output
color	size
Red	S
Red	M
Blue	S
Blue	M

Calculation:

2 × 2 = 4 rows
Diagram
Every Left Row

×

Every Right Row
Interview Answer

CROSS JOIN returns every possible combination of rows from both tables.

7. What is SELF JOIN?
Answer

A SELF JOIN joins a table with itself.

It is useful for hierarchical relationships such as:

Employee → Manager
Student → Mentor
Employees Table
id	name	manager_id
1	Alice	NULL
2	Bob	1
3	Charlie	1
Query
SELECT
e.name AS employee,
m.name AS manager
FROM employees e
LEFT JOIN employees m
ON e.manager_id = m.id;
Output
employee	manager
Alice	NULL
Bob	Alice
Charlie	Alice
Diagram
Employees

Employee

↓

Manager

(Same Table)
Interview Answer

SELF JOIN joins a table with itself using table aliases to compare or relate rows within the same table.

8. Difference between INNER JOIN and LEFT JOIN
INNER JOIN	LEFT JOIN
Returns only matching rows	Returns all rows from the left table
Non-matching rows are ignored	Non-matching rows return NULL
Smaller result set	Larger result set
Used when matching data is required	Used when all left table data is required
Example

Users

id	name
1	Jugal
2	Rahul
3	Aman

Orders

user_id	product
1	Laptop
2	Mobile
INNER JOIN Result
name	product
Jugal	Laptop
Rahul	Mobile

Only matching rows.

LEFT JOIN Result
name	product
Jugal	Laptop
Rahul	Mobile
Aman	NULL

Returns every user, even if they have no order.
