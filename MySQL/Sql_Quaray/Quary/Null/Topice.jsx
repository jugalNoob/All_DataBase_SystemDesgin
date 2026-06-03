NULL in SQL is one of the most important concepts to understand.

What is NULL?

NULL means:

Missing value
Unknown value
Not provided
Not applicable

It does not mean:

0
'' (empty string)
false

Example:


| id | name  | age  |
| -- | ----- | ---- |
| 1  | Rahul | 25   |
| 2  | Rohan | NULL |





For Rohan, SQL doesn't know the age.

Why NULL is tricky?

SQL uses three-valued logic:

TRUE
FALSE
UNKNOWN

Most programming languages have only:

TRUE
FALSE


Example 1 ::::::::::::::::::::::


SELECT *
FROM users
WHERE age > 20;

Data:

age
25
10
NULL

Evaluation:


Evaluation:

25 > 20     → TRUE
10 > 20     → FALSE
NULL > 20   → UNKNOWN

SQL only returns rows where condition is TRUE.


| age |
| --- |
| 25  |



Example 2: Biggest Interview Trap :::::::::::::

Correct way
SELECT *
FROM users
WHERE age IS NULL;




SELECT *
FROM users
WHERE age = NULL;

Result:

No rows

Why?

NULL = NULL

is not TRUE.

It's:

UNKNOWN
Correct way
SELECT *
FROM users
WHERE age IS NULL;


Example 3 ::::::::::::::::::::::::::::

Wrong:

WHERE age != NULL

or

WHERE age <> NULL

Both return nothing useful.

Correct:

WHERE age IS NOT NULL


::::::::::::::::::::::::::

Example 8: COALESCE



Replace NULL with a default value.

SELECT COALESCE(age, 0)
FROM users;

Data:

age
20
NULL

Result:

value
20
0

Very common in real projects.

Example 9: Sorting NULL
SELECT *
FROM users
ORDER BY age ASC;

PostgreSQL usually places NULL values last in ascending order.

You can control it:

ORDER BY age ASC NULLS FIRST

or

ORDER BY age ASC NULLS LAST
Mental Model

Think of NULL as:

"I don't know"

Examples:

Age = ?
Salary = ?
Phone = ?

Now answer:

? > 20

You can't say true or false.

That's why SQL returns:

UNKNOWN

And only rows evaluating to TRUE pass the WHERE clause.

Interview Questions

What does this return?

SELECT NULL = NULL;

Result:

NULL (UNKNOWN)

What about:

SELECT NULL IS NULL;

Result:

TRUE

That difference (= vs IS NULL) is one of the most frequently asked SQL interview questions.