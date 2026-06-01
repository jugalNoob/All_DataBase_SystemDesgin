CREATE INDEX idx_users_age
ON users(age);


CREATE INDEX idx_users_age_email
ON users(age,email);


EXPLAIN ANALYZE
SELECT *
FROM users
WHERE age > 70
ORDER BY age
LIMIT 5;




"Limit  (cost=1.19..1.20 rows=4 width=72) (actual time=0.036..0.038 rows=5.00 loops=1)"
"  Buffers: shared hit=1"
"  ->  Sort  (cost=1.19..1.20 rows=4 width=72) (actual time=0.035..0.036 rows=5.00 loops=1)"
"        Sort Key: age"
"        Sort Method: quicksort  Memory: 25kB"
"        Buffers: shared hit=1"
"        ->  Seq Scan on users  (cost=0.00..1.15 rows=4 width=72) (actual time=0.021..0.023 rows=10.00 loops=1)"
"              Filter: (age > 20)"
"              Rows Removed by Filter: 2"
"              Buffers: shared hit=1"
"Planning Time: 0.101 ms"
"Execution Time: 0.058 ms"//what is menaing after use indexing





Good question.

Your output shows PostgreSQL is NOT using the index.

Look at this line:

Seq Scan on users

Seq Scan = Sequential Scan = Full Table Scan.

PostgreSQL is reading all rows from the table.

Let's understand the output
Filter
Filter: (age > 20)
Rows Removed by Filter: 2

Suppose your table has:

12 rows total
10 rows age > 20
2 rows age <= 20

PostgreSQL scanned all 12 rows.

Sort
Sort Key: age
Sort Method: quicksort

After finding 10 matching rows, PostgreSQL sorted them by age.

Limit
Limit
rows=5

After sorting, it returned only the first 5 rows.

Why didn't PostgreSQL use the index?

Most likely because your table is tiny.

Notice:

rows=10

Only about 10 rows matched.

For a small table:

Scan all rows = very cheap

Using an index might actually be slower than reading the whole table.

PostgreSQL's optimizer knows this.

Example

Imagine:

Users table = 12 rows

To find age > 20:

Option 1
Read 12 rows
Option 2
Read index
Jump to table
Fetch rows

For 12 rows, Option 1 is cheaper.

So PostgreSQL chooses:

Seq Scan
How to see an Index Scan?

Insert lots of data.

Example:

INSERT INTO users(name, age)
SELECT
  md5(random()::text),
  (random() * 80)::int
FROM generate_series(1,100000);

Now:

CREATE INDEX idx_users_age
ON users(age);

Run:

EXPLAIN ANALYZE
SELECT *
FROM users
WHERE age > 70
ORDER BY age
LIMIT 5;

You may see:

Index Scan using idx_users_age

because now PostgreSQL can avoid scanning 100,000 rows.