| id | name  | price |
| -- | ----- | ----- |
| 1  | Ram   | 500   |
| 2  | Mohan | 700   |
| 3  | Anku  | 900   |
| 4  | Jul   | 1000  |


Query:

SELECT
    id,
    name,
    price,
    LEAD(price, 1, 0) OVER (ORDER BY id) AS next_price
FROM public.users;

Output:

| id | name  | price | next_price |
| -- | ----- | ----- | ---------- |
| 1  | Ram   | 500   | 700        |
| 2  | Mohan | 700   | 900        |
| 3  | Anku  | 900   | 1000       |
| 4  | Jul   | 1000  | 0          |


Ram   -> next row price = 700
Mohan -> next row price = 900
Anku  -> next row price = 1000
Jul   -> no next row, so 0#




Country-wise Example
SELECT
    id,
    name,
    country,
    price,
    LEAD(price, 1, 0) OVER (
        PARTITION BY country
        ORDER BY id
    ) AS next_price
FROM public.users;

Data:

id	name	country	price
1	Ram	India	500
2	Mohan	India	700
3	John	USA	900
4	Jul	India	1000

Output:

id	name	country	price	next_price
1	Ram	India	500	700
2	Mohan	India	700	1000
4	Jul	India	1000	0
3	John	USA	900	0

Because PARTITION BY country creates separate groups.

Compare LAG vs LEAD
id	price	LAG(price)	LEAD(price)
1	500	NULL	700
2	700	500	900
3	900	700	1000
4	1000	900	NULL

Think of it like this:

500 -> 700 -> 900 -> 1000
 ^      ^      ^       ^
LAG   LAG    LAG     LAG

500 -> 700 -> 900 -> 1000
 |      |      |       |
LEAD  LEAD   LEAD    NULL

Interview use cases:

Next salary
Next login date
Next order amount
Month-to-month forecasting
Comparing current row with the next row in time-series data.