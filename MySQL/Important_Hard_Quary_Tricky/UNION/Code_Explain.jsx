UNION in SQL is used to combine 
the results of two or more
 SELECT queries into one result, while removing duplicate rows.

Simple example

Suppose you have two tables.

students

name
Jugal
Rahul
Amit

teachers

name
Rahul
Neha

If you run:

SELECT name FROM students
UNION
SELECT name FROM teachers;

Output:

name
Jugal
Rahul
Amit
Neha

Notice that Rahul appears only once, even though it exists in both tables.


How it works

Think of two lists:

List 1: Apple, Banana, Orange
List 2: Banana, Mango

UNION combines them into:

Apple
Banana
Orange
Mango

Duplicate values are removed.




2 ... :::::::  

UNION ALL

If you want to keep duplicates, use UNION ALL.

SELECT name FROM students
UNION ALL
SELECT name FROM teachers;

Output:

name
Jugal
Rahul
Amit
Rahul
Neha

Here, Rahul appears twice.