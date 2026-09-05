30. Total salary
SELECT SUM(salary)
FROM users;
31. Highest salary
SELECT *
FROM users
ORDER BY salary DESC
LIMIT 1;
32. Lowest salary
SELECT *
FROM users
ORDER BY salary ASC
LIMIT 1;
33. Multiple conditions
SELECT *
FROM users
WHERE country='India'
AND status='Active'
AND age>20;
34. Group By
SELECT country,COUNT(*)
FROM users
GROUP BY country;
35. Having
SELECT country,COUNT(*)
FROM users
GROUP BY country
HAVING COUNT(*)>2;
36. Find duplicate names
SELECT name,COUNT(*)
FROM users
GROUP BY name
HAVING COUNT(*)>1;
37. Exists
SELECT *
FROM users u
WHERE EXISTS(
SELECT 1
FROM orders o
WHERE o.user_id=u.id
);
38. Any
SELECT *
FROM users
WHERE age > ANY(
SELECT age
FROM users
WHERE country='India'
);
39. All
SELECT *
FROM users
WHERE age > ALL(
SELECT age
FROM users
WHERE country='India'
);
40. Case
SELECT
name,
age,
CASE
WHEN age>=18 THEN 'Adult'
ELSE 'Minor'
END AS category
FROM users;