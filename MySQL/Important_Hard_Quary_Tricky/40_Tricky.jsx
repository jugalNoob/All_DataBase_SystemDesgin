For fresher-to-mid backend interviews, these 40 SQL questions cover most of what interviewers ask.

Assume:

users
(
  id,
  name,
  age,
  city,
  department,
  salary,
  created_at
)


1. All Users
SELECT *
FROM users;


2. Specific Columns
SELECT name, age
FROM users;


3. Age Greater Than 18

SELECT *
FROM users
WHERE age > 18;


4. Between
SELECT *
FROM users
WHERE age BETWEEN 20 AND 30;



5. IN
SELECT *
FROM users
WHERE city IN ('Delhi','Mumbai');


6. LIKE
SELECT *
FROM users
WHERE name LIKE 'J%';


7. NULL Check
SELECT *
FROM users
WHERE city IS NULL;


8. NOT NULL
SELECT *
FROM users
WHERE city IS NOT NULL;


9. DISTINCT

SELECT DISTINCT city
FROM users;


10. Count Records


SELECT COUNT(*)
FROM users;


11. Max Salary
SELECT MAX(salary)
FROM users;
12. Min Salary
SELECT MIN(salary)
FROM users;
13. Average Salary
SELECT AVG(salary)
FROM users;
14. Sum Salary
SELECT SUM(salary)
FROM users;
15. Sort Descending
SELECT *
FROM users
ORDER BY salary DESC;


16. Top 5 Records

SELECT *
FROM users
LIMIT 5;


17. Pagination
SELECT *
FROM users
LIMIT 10 OFFSET 20;


18. Group By City


SELECT city, COUNT(*)

FROM users

GROUP BY city;


19. Having

SELECT city, COUNT(*)
FROM users
GROUP BY city
HAVING COUNT(*) > 5;


20. Update Record

UPDATE users
SET city='Delhi'
WHERE id=1;


21. Delete Record


DELETE FROM users
WHERE id=1;


22. Second Highest Salary

SELECT MAX(salary)
FROM users
WHERE salary <
(
  SELECT MAX(salary)
  FROM users
);



23. Third Highest Salary


SELECT salary
FROM
(
  SELECT salary,
         DENSE_RANK()
         OVER(ORDER BY salary DESC) rnk
  FROM users
) t
WHERE rnk=3;


24. Duplicate Names
SELECT name,
       COUNT(*)
FROM users
GROUP BY name

HAVING COUNT(*) > 1;



25. Remove Duplicates
DELETE FROM users
WHERE id NOT IN
(
  SELECT MIN(id)
  FROM users
  GROUP BY name
);



26. Users Above Average Salary
SELECT *
FROM users
WHERE salary >
(
  SELECT AVG(salary)
  FROM users
);



27. City With Highest Users
SELECT city,
       COUNT(*) total
FROM users
GROUP BY city
ORDER BY total DESC
LIMIT 1;
28. Salary Greater Than Department Average
SELECT *
FROM users u
WHERE salary >
(
  SELECT AVG(salary)
  FROM users
  WHERE department=u.department
);

Correlated Subquery.

29. Running Salary Total
SELECT
salary,
SUM(salary)
OVER(ORDER BY id)
AS running_total
FROM users;
30. Row Number
SELECT
name,
ROW_NUMBER()
OVER(ORDER BY salary DESC)
FROM users;
31. Rank
SELECT
name,
RANK()
OVER(ORDER BY salary DESC)
FROM users;
32. Dense Rank
SELECT
name,
DENSE_RANK()
OVER(ORDER BY salary DESC)
FROM users;
33. Highest Salary Per Department
SELECT *
FROM
(
  SELECT *,
         ROW_NUMBER()
         OVER(
           PARTITION BY department
           ORDER BY salary DESC
         ) rn
  FROM users
) t
WHERE rn=1;
34. Previous Salary
SELECT
salary,
LAG(salary)
OVER(ORDER BY salary)
FROM users;
35. Next Salary
SELECT
salary,
LEAD(salary)
OVER(ORDER BY salary)
FROM users;
36. First User Per Department
SELECT *
FROM
(
  SELECT *,
         ROW_NUMBER()
         OVER(
           PARTITION BY department
           ORDER BY created_at
         ) rn
  FROM users
) t
WHERE rn=1;
37. CTE Example
WITH adults AS
(
  SELECT *
  FROM users
  WHERE age >= 18
)
SELECT *
FROM adults;
38. Recursive CTE
WITH RECURSIVE nums AS
(
  SELECT 1

  UNION ALL

  SELECT nums+1
  FROM nums
  WHERE nums < 10
)
SELECT *
FROM nums;
39. Materialized View
CREATE MATERIALIZED VIEW city_stats AS
SELECT city,
       COUNT(*)
FROM users
GROUP BY city;

Refresh:

REFRESH MATERIALIZED VIEW city_stats;
40. Most Common Interview Query

Find top 3 earners in each department:

SELECT *
FROM
(
  SELECT *,
         DENSE_RANK()
         OVER(
           PARTITION BY department
           ORDER BY salary DESC
         ) rnk
  FROM users
) t
WHERE rnk <= 3;
Freshers: Focus on these first
WHERE
ORDER BY
LIMIT/OFFSET
GROUP BY
HAVING
JOINs
Subqueries
CTE
ROW_NUMBER
RANK / DENSE_RANK
LAG / LEAD
UPDATE / DELETE

If you can confidently write and explain queries #1–#30, you're already above the level expected in many fresher backend intervie