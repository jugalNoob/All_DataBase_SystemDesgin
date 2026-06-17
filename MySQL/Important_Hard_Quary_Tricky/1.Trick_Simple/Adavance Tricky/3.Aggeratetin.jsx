1.. -->> Group By count

select country,count(*)

 from public.users

group by country


2..Total Count Filed  --->>

select count(*) from public.users

3.. Get Age Max Field   and Field  --->>

select MAX(age) from public.users

select MIN (age) from public.users


4.. -->> Group By count country 


select Country , count(country) from public.users
group by country


5.. --->>  Having age only min > 18 ::::

select  MIN  (age) from public.users
group by age 
HAVING  min(age) > 20
ORDER by age ASC


Advanced MongoDB Aggregation Operators (similar to SQL aggregates)

SELECT country,
       COUNT(*),
       AVG(age),
       MAX(age),
       MIN(age)
FROM users
GROUP BY country;


5. HAVING Example

Your query:

SELECT MIN(age)
FROM users
GROUP BY age
HAVING MIN(age) > 20
ORDER BY age ASC;

This is a little strange because you're grouping by the same column you're taking MIN() on.


4. Group By Country Count
SQL
SELECT country, COUNT(country)
FROM users
GROUP BY country;

More commonly:

SELECT country, COUNT(*)
FROM users
GROUP BY country;


