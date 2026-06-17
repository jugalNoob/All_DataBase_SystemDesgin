1. Get users whose age is greater than average age
SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM public.users
);
Example

Ages:

10
20
30
40
50

Average:

(10+20+30+40+50)/5 = 30

Result:

40
50
2. Get first 5 ages (sorted), calculate their average, then find users greater than that average

Your query is almost correct. PostgreSQL requires an alias for the inner query:

SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM (
        SELECT age
        FROM public.users
        ORDER BY age ASC
        LIMIT 5
    ) AS first_five
);
Example

Ages:

10
20
30
40
50
60
70

First 5 sorted:

10
20
30
40
50

Average:

30

Result:

40
50
60
70


3. Update rows whose age is 
above average


UPDATE users
SET name = 'xxx'
WHERE age > (
    SELECT AVG(age)
    FROM public.users
);
Before


| id | name | age |
| -- | ---- | --- |
| 1  | A    | 20  |
| 2  | B    | 30  |
| 3  | C    | 40  |
| 4  | D    | 50  |



Average:

35
After


| id | name | age |
| -- | ---- | --- |
| 1  | A    | 20  |
| 2  | B    | 30  |
| 3  | xxx  | 40  |
| 4  | xxx  | 50  |



Interview-Level Variations
Users with maximum age
SELECT *
FROM users
WHERE age = (
    SELECT MAX(age)
    FROM users
);
Users with minimum age
SELECT *
FROM users
WHERE age = (
    SELECT MIN(age)
    FROM users
);
Users older than the youngest user
SELECT *
FROM users
WHERE age > (
    SELECT MIN(age)
    FROM users
);
Delete users below average age
DELETE FROM users
WHERE age < (
    SELECT AVG(age)
    FROM users
);
Increase age by 5 for users above average age
UPDATE users
SET age = age + 5
WHERE age > (
    SELECT AVG(age)
    FROM users
);

These are classic SQL interview questions because they combine aggregate functions (AVG, MAX, MIN) with subqueries and UPDATE/DELETE operations.