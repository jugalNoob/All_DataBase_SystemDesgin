1. Simple remove Duplcate  

SELECT DISTINCT country
FROM users;

2.Find Duplcate  
select country,count(country)  from public.users
group by  country


3.Remove remove 

select country,count(country)  from public.users
group by  country
HAVING count(country) <= 1

4..toExponential


SELECT LOWER(country), COUNT(*)
FROM users
GROUP BY LOWER(country)
HAVING COUNT(*) > 1;