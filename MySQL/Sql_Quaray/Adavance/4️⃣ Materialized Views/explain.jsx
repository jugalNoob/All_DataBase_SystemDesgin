-4️⃣ Materialized Views

Materialized View = stored query result.

Normal VIEW:

CREATE VIEW ...

stores only query.

Every time query reruns.

Materialized View

Stores actual data physically.

Very fast reads.

Example
Expensive Aggregation
SELECT city, COUNT(*)
FROM users
GROUP BY city;

If table has 500 million rows → slow.

Create Materialized View
CREATE MATERIALIZED VIEW city_stats AS
SELECT city, COUNT(*)
FROM users
GROUP BY city;
What Happens
query runs once
   ↓
result stored physically
   ↓
future reads become fast
Read From It


SELECT * FROM city_stats;

Very fast.

Problem

Materialized views become outdated.

Need refresh.

Refresh
REFRESH MATERIALIZED VIEW city_stats;