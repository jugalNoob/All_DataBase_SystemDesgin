Rules for using UNION

Both SELECT statements must have:

The same number of columns.
Compatible data types.
Columns in the same order.

✅ Correct:

SELECT id, name FROM students
UNION
SELECT id, name FROM teachers;

❌ Incorrect:

SELECT id, name FROM students
UNION
SELECT id FROM teachers;

This gives an error because the first query 
returns 2 columns and the
 second returns 1 column.

Another example

Suppose you have:

india_customers

name
A
B

usa_customers

name
B
C
SELECT name FROM india_customers
UNION
SELECT name FROM usa_customers;

Result:

A
B
C

With UNION ALL:

SELECT name FROM india_customers
UNION ALL
SELECT name FROM usa_customers;

Result:

A
B
B
C
