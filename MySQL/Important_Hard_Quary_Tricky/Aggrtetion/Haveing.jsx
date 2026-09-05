select country, count(country) from public.users
group by country
HAVING  count(age) > 1
