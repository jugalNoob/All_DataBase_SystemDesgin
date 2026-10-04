11. Difference Between CTE
 and Subquery

Feature	Subquery	CTE

Easy	✅	✅
Reusable	❌	✅
Readability	❌	✅



12. What is a Window Function?

Performs calculations while
 keeping rows.

SELECT
    name,
    AVG(salary) OVER()
FROM employees;



13. ROW_NUMBER()
SELECT
ROW_NUMBER() OVER()
FROM users;

Output:

1
2
3
4


14. RANK()


SELECT
RANK() OVER(
ORDER BY salary DESC
)
FROM employees;

Example:

100 -> Rank 1
100 -> Rank 1
90  -> Rank 3
15. DENSE_RANK()
100 -> Rank 1
100 -> Rank 1
90  -> Rank 2

No gaps.

16. Highest Salary Per Department

Very common interview question.

WITH ranked AS
(
SELECT *,
ROW_NUMBER() OVER(
PARTITION BY department
ORDER BY salary DESC
) rn
FROM employees
)
SELECT *
FROM ranked
WHERE rn = 1;


17. Difference Between COUNT(*) 

and COUNT(column)

COUNT(*)

Counts all rows.

COUNT(email)

Ignores NULL values.


18. What is NULL?

Unknown value.

SELECT *
FROM users
WHERE email IS NULL;

Wrong:

email = NULL

Correct:

email IS NULL


19. What is BETWEEN?
SELECT *
FROM users
WHERE age BETWEEN 20 AND 30;

Equivalent:

age >= 20
AND age <= 30


20. Difference Between UNION and
 UNION ALL
UNION

Removes duplicates.

SELECT name FROM a
UNION
SELECT name FROM b;
UNION ALL

Keeps duplicates.

SELECT name FROM a

UNION ALL

SELECT name FROM b;

