Interview One-Liner

View = saved SQL query.

Materialized View = saved SQL query plus stored results on disk.

REFRESH MATERIALIZED VIEW = rerun the query and update the stored results with the latest data.




Without Materialized View

Table:

users (500 million rows)

Query:

SELECT city, COUNT(*)
FROM users
GROUP BY city;

Database must:

Read 500M rows
     ↓
Group by city
     ↓
Count users
     ↓
Return result

Every time you run the query, it does all the work again.

Imagine:

Delhi     5,000,000
Mumbai    4,000,000
Pune      2,000,000

To get these counts, PostgreSQL scans the huge table each time.




::: ---::: 
Materialized View

Create it:

CREATE MATERIALIZED VIEW city_stats AS
SELECT city, COUNT(*)
FROM users
GROUP BY city;

What happens?

users table (500M rows)
       ↓
Run aggregation once
       ↓
Store result on disk
       ↓
city_stats created

Stored data:

city_stats

Delhi     5,000,000
Mumbai    4,000,000
Pune      2,000,000

Now the database doesn't need to scan 500M rows again.


::--::


Reading From Materialized View
SELECT * FROM city_stats;

Database:

Read small stored table

instead of:

Scan 500M rows
Group
Count
Return

Much faster.

Why It Becomes Outdated

Suppose:

Current data:

Delhi = 5,000,000

New user joins Delhi:

INSERT INTO users(name, city)
VALUES ('Jugal', 'Delhi');

Now actual count is:

Delhi = 5,000,001

But materialized view still contains:

Delhi = 5,000,000

because it is a snapshot of the data when it was created.


::: ----::::

REFRESH MATERIALIZED VIEW
REFRESH MATERIALIZED VIEW city_stats;

Meaning:

Delete old stored result
        ↓
Run query again
        ↓
Store new result

Flow:

users table
      ↓
SELECT city, COUNT(*)
FROM users
GROUP BY city
      ↓
Generate fresh counts
      ↓
Overwrite city_stats

Now:

Delhi = 5,000,001

is updated.