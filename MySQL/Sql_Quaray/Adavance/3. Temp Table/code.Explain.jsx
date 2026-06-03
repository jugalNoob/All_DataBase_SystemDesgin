CREATE TEMP TABLE avg_age AS
SELECT AVG(age) AS val FROM users;

SELECT *
FROM users, avg_age
WHERE users.age > avg_age.val;

