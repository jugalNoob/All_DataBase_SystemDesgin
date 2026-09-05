
with ADULTI AS(
select * from public.users
where age > 20
),
FILTER AS(
select * from ADULTI
where age  < 30
)
select * from FILTER 

:1 :::



WITH Filter AS (
    SELECT *
    FROM public.users
    ORDER BY age ASC
    LIMIT 5
)

SELECT MAX(age) AS max_age
FROM Filter;



WITH Filter AS (
    SELECT *
    FROM public.users
    ORDER BY age ASC
    LIMIT 5
),

Adult AS (
    SELECT MAX(age) AS max_age
    FROM Filter
)

SELECT *
FROM Adult;