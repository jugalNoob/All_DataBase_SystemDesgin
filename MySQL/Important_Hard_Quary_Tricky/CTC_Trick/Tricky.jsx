WITH youngest_users AS (
    SELECT age
    FROM public.users
    ORDER BY age
    LIMIT 5
)
SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM youngest_users
);
The CTE version is often:

✅ Easier to read
✅ Easier to debug
✅ Easier to reuse if you need
 youngest_users multiple times


//singLe USE  --------------------->>>

WITH filter AS (
    SELECT *
    FROM public.users
    WHERE age > 22
)
SELECT *
FROM filter;


//MULTI Use CTC 

with filter AS(
       select * 
	   from public.users
	   where age > 22
),

adult AS(
       select * 
	   from filter
	   where age < 30
)

select *
from adult


:::::::::: Option 

with FILTER AS(
select * from public.users
where age > 20
),
ADULT AS(
select * from FILTER
where country='Dubia'
)
select * from ADULT