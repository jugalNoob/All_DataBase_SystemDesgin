21. Third largest age
SELECT *
FROM users
ORDER BY age DESC
LIMIT 1 OFFSET 2;
22. Top 5 oldest
SELECT *
FROM users
ORDER BY age DESC
LIMIT 5;
23. Youngest 5
SELECT *
FROM users
ORDER BY age ASC
LIMIT 5;
24. Pagination

Page 2 (10 per page)

SELECT *
FROM users
ORDER BY id
LIMIT 10 OFFSET 10;
25. Count all users
SELECT COUNT(*)
FROM users;
26. Count active users
SELECT COUNT(*)
FROM users
WHERE status='Active';
27. Maximum age
SELECT MAX(age)
FROM users;
28. Minimum age
SELECT MIN(age)
FROM users;
29. Average age
SELECT AVG(age)
FROM users;
30. Total salary
SELECT SUM(salary)
FROM users;