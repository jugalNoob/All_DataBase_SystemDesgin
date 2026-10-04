with ADULT AS (
select * from public.users 
where age > 20 and age <30
order by age ASC
)

select name,country from ADULT





with FILTER AS(
select * from public.users
where age > 20
),
ADULT AS(
select * from FILTER
where age < 30
)
select * from ADULT


2 . 

with Filter AS(
select * from public.users
where age > 20 
),
Adult AS(
select * from Filter 
where age  < 30
),
avager AS(
select avg(age) from Adult
)
select * from avager

SELECT AVG(age) AS average_age
FROM public.users
WHERE age > 20
  AND age < 30;

  1. <!--  -->

  with adult AS(
select * from public.users
where age > 20
)
select * from adult
where age < 30