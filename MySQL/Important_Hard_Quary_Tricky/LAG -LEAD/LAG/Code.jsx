select 
     id,
	 name,
	 age,
	 country,
     LAG(price) over(order by price) as jugalsharma
from users


::::::::::::::::::::::::::::::--->>

SELECT
    id,
    name,
    country,
    price,
    LAG(price) OVER (
        PARTITION BY country
        ORDER BY id
    ) AS previous_price
FROM public.users;


:::::::::::::--------------------->>

LAG(salary, 2, 0)


SELECT
    id,
    name,
    country,
    price,
    LAG(price, 1, 0) OVER (
        PARTITION BY country
        ORDER BY id
    ) AS previous_price
FROM public.users;

::::::::::::::: >>>>>>>>>>>>>>>>>

SELECT
    id,
    name,
    price,
    price - LAG(price) OVER (ORDER BY id) AS diff
FROM users;





:::::::::::::::::::::::::::::_____________:>>::


Haan, bilkul.

LAG(price, 1, 0)

ka matlab hai:

price → jis column ki previous value chahiye
1 → 1 row piche dekho
0 → agar previous row nahi mili to 0 return karo

Query:

SELECT
    id,
    name,
    country,
    price,
    LAG(price, 1, 0) OVER (
        PARTITION BY country
        ORDER BY id
    ) AS previous_price
FROM public.users;

Example Data:

id	name	country	price
1	Ram	India	500
2	Mohan	India	700
3	John	USA	900
4	Jul	India	1000

Output:

id	name	country	price	previous_price
1	Ram	India	500	0
2	Mohan	India	700	500
4	Jul	India	1000	700
3	John	USA	900	0

Because:

Ram is the first row in the India partition → no previous row → 0
Mohan's previous price = 500
Jul's previous price = 700
John is the first row in the USA partition → no previous row → 0

So yes, the third argument (0) replaces the default NULL value when there is no previous row. It does not remove NULL values from the price column itself; it only handles the case where LAG() cannot find a previous row.