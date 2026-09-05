 5. Skip rows how to use 

Agar aap LAG() ya LEAD() me rows skip karna chahte ho, to offset parameter use karte hain.

2 Rows Piche (Skip 1 Row)
SELECT
    id,
    price,
    LAG(price, 2, 0) OVER (ORDER BY id) AS prev_2_rows
FROM users;

Data:

id	price
1	500
2	700
3	900
4	1000
5	1200

Output:

id	price	prev_2_rows
1	500	0
2	700	0
3	900	500
4	1000	700
5	1200	900

LAG(price, 2, 0) means: 2 rows piche dekho.

3 Rows Aage (Skip 2 Rows)
SELECT
    id,
    price,
    LEAD(price, 3, 0) OVER (ORDER BY id) AS next_3_rows
FROM users;

Output:

id	price	next_3_rows
1	500	1000
2	700	1200
3	900	0
4	1000	0
5	1200	0

LEAD(price, 3, 0) means: 3 rows aage dekho.

General Formula
LAG(column, n, default_value)
LEAD(column, n, default_value)

Where:

n = 1 → previous/next row
n = 2 → skip 1 row
n = 3 → skip 2 rows
n = 5 → skip 4 rows

For example:

LAG(price, 5, 0) OVER (ORDER BY id)

means:

Current Row
    ↑
5 rows piche jao

and

LEAD(price, 5, 0) OVER (ORDER BY id)

means:

Current Row
    ↓
5 rows aage jao

This is commonly used for:

Comparing current month with 3 months ago
Comparing current sale with 7 days ago
Forecasting and trend analysis
Time-series reporting in analytics systems.