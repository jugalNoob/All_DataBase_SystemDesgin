1 what get Min age 
SELECT MIN(age) AS min_age
FROM public.users;

2. what Count SQL;

SELECT COUNT(age) FROM public.users;

This counts how many rows have a non-NULL age value.

So if age has values like 10, 20, 30, 40, 50, the result is:

3 . DISTINCT count only 

If you want to count only unique ages, use:

SELECT COUNT(DISTINCT age) FROM public.users;



4.all allow   count 


SELECT COUNT(*) FROM public.users;

counts every row, even if age or country is NULL.

| name | age  | country |
| ---- | ---- | ------- |
| A    | 20   | India   |
| B    | NULL | India   |
| C    | 30   | NULL    |


COUNT(*) = 3

COUNT(age) = 2 because it counts only rows where age is not NULL.

So:

SELECT COUNT(*) FROM public.users;

means how many total records are in the table.


. 5 AVG() works only with a numeric column or


 numeric expression, not with *.


AVG(age) → average of age numbers
AVG(*) → invalid

So:

SELECT AVG(age) FROM public.users;

is correct, because age is numeric.

But this is wrong:

SELECT AVG(*) FROM public.users;

because * means all columns / all rows, and average
 cannot be calculated 
on name or country since they are strings.

