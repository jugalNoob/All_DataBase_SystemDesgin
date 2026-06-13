Normal View vs Materialized View
View
CREATE VIEW city_stats AS
SELECT city, COUNT(*)
FROM users
GROUP BY city;

Every read:

Run query again

Always fresh, but can be slow.

Materialized View
CREATE MATERIALIZED VIEW city_stats AS
SELECT city, COUNT(*)
FROM users
GROUP BY city;

Every read:

Read stored result

Very fast, but data can become stale until refreshed.