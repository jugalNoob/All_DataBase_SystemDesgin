SELECT name, country, COUNT(*)
FROM users
GROUP BY name, country;