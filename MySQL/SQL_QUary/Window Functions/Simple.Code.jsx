SELECT 
    id, 
    name, 
    age,
    AVG(age) OVER() AS company_average_age
FROM users;


✅ Your Query:
SELECT
    id,
    name,
    age,
    AVG(age) OVER() AS jugalsharam
FROM users;
🔍 What it means (simple):
AVG(age) → calculates average age
OVER() → tells SQL: “apply this calculation as a window function”
No PARTITION BY → so it considers all rows together
Result → same average value repeated in every row

:::::::::::::::::::: ::::::::::::::::::::::::::::::::::::



select
     id,
	 name,
	 age,
	 AVG(age) over(PARTITION BY name) as jugalsharam
from users




::::::::::::::::::::::::::::::::::::::::::::::::::::::
SELECT 
    id,
	name,
	age,
	AVG(age)
	over() as userjugal
	from users

::::::::::::::::::::::::::::::::::::::::::::::::


SELECT 
    id, 
    name, 
    country,
    age,
    AVG(age) OVER(PARTITION BY country) AS country_average_age
FROM users;


