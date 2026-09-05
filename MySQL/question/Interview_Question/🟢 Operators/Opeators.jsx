🟢 Operators
=
!=
>
<
>=
<=
IN
NOT IN
BETWEEN
LIKE
IS NULL
AND
OR
NOT



QL Interview Guide – Part 3 (Operators)

Operators are used to compare values and filter records in SQL queries.

Example table:

id	name	age	city	salary
1	Jugal	26	Jammu	50000
2	Rahul	24	Delhi	40000
3	Aman	22	Mumbai	30000
4	Neha	28	Delhi	60000
1. = (Equal To)

Used to find records
 with an exact match.

Example
SELECT *
FROM users
WHERE city = 'Delhi';

Output:

name	city
Rahul	Delhi
Neha	Delhi
Interview Answer

= returns rows where the 
column value exactly 
matches the specified value.

2. != (Not Equal To)

Used to find records that are not equal to a value.

Example
SELECT *
FROM users
WHERE city != 'Delhi';

Output:

name	city
Jugal	Jammu
Aman	Mumbai

Note: <> is also a standard SQL "not equal" operator and works in many databases.

Interview Answer

!= (or <>) returns rows where the value is different from the specified value.

3. > (Greater Than)

Returns rows where the value is greater than the given value.

Example
SELECT *
FROM users
WHERE age > 24;

Output:

name	age
Jugal	26
Neha	28
4. < (Less Than)

Returns rows where the value is less than the given value.

Example
SELECT *
FROM users
WHERE age < 25;

Output:

name	age
Rahul	24
Aman	22
5. >= (Greater Than or Equal To)
Example
SELECT *
FROM users
WHERE age >= 26;

Output:

name	age
Jugal	26
Neha	28
6. <= (Less Than or Equal To)
Example
SELECT *
FROM users
WHERE age <= 24;

Output:

name	age
Rahul	24
Aman	22
7. IN

Used to match multiple values in the same column.

Instead of writing:

SELECT *
FROM users
WHERE city = 'Delhi'
OR city = 'Mumbai';

You can write:

SELECT *
FROM users
WHERE city IN ('Delhi', 'Mumbai');

Output:

name	city
Rahul	Delhi
Neha	Delhi
Aman	Mumbai
Interview Answer

IN checks whether a value exists in a list of values.

8. NOT IN

Returns rows whose values are not in the list.

Example
SELECT *
FROM users
WHERE city NOT IN ('Delhi', 'Mumbai');

Output:

name	city
Jugal	Jammu
9. BETWEEN

Used to find values within a range.

Example
SELECT *
FROM users
WHERE age BETWEEN 22 AND 26;

Output:

name	age
Aman	22
Rahul	24
Jugal	26

Equivalent to:

WHERE age >= 22
AND age <= 26;
Interview Answer

BETWEEN returns values within a specified range (inclusive of both ends).

10. LIKE

Used for pattern matching.

Starts with J
SELECT *
FROM users
WHERE name LIKE 'J%';

Matches:

Jugal
John
Jack
Ends with a
SELECT *
FROM users
WHERE name LIKE '%a';

Matches:

Neha
Contains "ug"
SELECT *
FROM users
WHERE name LIKE '%ug%';

Matches:

Jugal
Single Character (_)
SELECT *
FROM users
WHERE name LIKE 'J____';

Matches any five-letter name starting with J.

Example:

Jugal
James
Wildcards
Symbol	Meaning
%	Zero or more characters
_	Exactly one character
Interview Answer

LIKE is used to search for text using wildcard patterns.

11. IS NULL

Checks whether a column contains a NULL value.

Example:

id	phone
1	NULL
2	9876543210

Query:

SELECT *
FROM users
WHERE phone IS NULL;

Output:

id	phone
1	NULL
IS NOT NULL
SELECT *
FROM users
WHERE phone IS NOT NULL;
Interview Answer

IS NULL checks whether a column has a NULL value. You cannot use = NULL.

12. AND

Returns rows only when all conditions are true.

Example
SELECT *
FROM users
WHERE city = 'Delhi'
AND age > 25;

Output:

name	city	age
Neha	Delhi	28
Interview Answer

AND combines conditions where every condition must be true.

13. OR

Returns rows when at least one condition is true.

Example
SELECT *
FROM users
WHERE city = 'Delhi'
OR city = 'Jammu';

Output:

name	city
Jugal	Jammu
Rahul	Delhi
Neha	Delhi
Interview Answer

OR combines conditions where any one condition can be true.

14. NOT

Reverses a condition.

Example
SELECT *
FROM users
WHERE NOT city = 'Delhi';

Equivalent to:

SELECT *
FROM users
WHERE city != 'Delhi';

Output:

name	city
Jugal	Jammu
Aman	Mumbai
Interview Answer

NOT negates a condition and returns rows that do not satisfy it.

Operator Summary
Operator	Purpose	Example
=	Equal	age = 26
!= / <>	Not Equal	city != 'Delhi'
>	Greater Than	salary > 50000
<	Less Than	age < 25
>=	Greater Than or Equal	age >= 18
<=	Less Than or Equal	salary <= 40000
IN	Match any value in a list	city IN ('Delhi','Mumbai')
NOT IN	Exclude a list of values	city NOT IN ('Delhi')
BETWEEN	Value within a range	age BETWEEN 20 AND 30
LIKE	Pattern matching	name LIKE 'J%'
IS NULL	Find NULL values	phone IS NULL
AND	All conditions must be true	age > 20 AND city='Delhi'
OR	Any condition can be true	city='Delhi' OR city='Jammu'
NOT	Reverse a condition	NOT age > 25
Common Interview Questions
Q1. What is the difference between IN and OR?

IN is used when checking multiple values of the same column.

WHERE city IN ('Delhi', 'Mumbai')

OR can compare different columns or different conditions.

WHERE city = 'Delhi'
OR age > 25
Q2. What is the difference between = and LIKE?
= checks for an exact match.
LIKE checks for a pattern using % and _.

Example:

WHERE name = 'Jugal'

Exact match only.

WHERE name LIKE 'Jug%'

Matches Jugal, Jugdeep, etc.

Q3. Why can't we write WHERE phone = NULL?

Because NULL means unknown, not an actual value. SQL requires:

WHERE phone IS NULL

or

WHERE phone IS NOT NULL

to test for missing values.