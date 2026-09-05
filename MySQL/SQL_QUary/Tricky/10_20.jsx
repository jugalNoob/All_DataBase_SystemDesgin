11. AND
SELECT *
FROM users
WHERE age > 20
AND age < 30;
12. OR
SELECT *
FROM users
WHERE age < 20
OR age > 30;

⚠️ Your example:

WHERE age > 20 OR age < 30

is almost always true for every age except impossible values, so it returns nearly all rows. A better interview example is age < 20 OR age > 30.

13. NOT
SELECT *
FROM users
WHERE NOT age = 22;
14. LIKE

Starts with J

SELECT *
FROM users
WHERE name LIKE 'J%';

Ends with l

SELECT *
FROM users
WHERE name LIKE '%l';

Contains ug

SELECT *
FROM users
WHERE name LIKE '%ug%';

Exactly 5 letters

SELECT *
FROM users
WHERE name LIKE '_____';
15. IS NULL
SELECT *
FROM users
WHERE salary IS NULL;
16. IS NOT NULL
SELECT *
FROM users
WHERE salary IS NOT NULL;
17. DISTINCT
SELECT DISTINCT country
FROM users;
18. First (smallest age)
SELECT *
FROM users
ORDER BY age ASC
LIMIT 1;
19. Last (largest age)
SELECT *
FROM users
ORDER BY age DESC
LIMIT 1;
20. Second largest age
SELECT *
FROM users
ORDER BY age DESC
LIMIT 1 OFFSET 1;