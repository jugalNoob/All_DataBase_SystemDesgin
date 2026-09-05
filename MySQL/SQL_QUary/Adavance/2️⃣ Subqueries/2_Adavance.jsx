SELECT MAX(age)
FROM (
    SELECT age
    FROM public.users
    ORDER BY age ASC
    LIMIT 5
) AS youngest_five;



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

::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::


select * from public.users 
where age >(
      select AVG(age)
	  from(
           select * from 
		   public.users
		   ORDER by age ASC
		   limit 5
	  )
)




SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM public.users
    WHERE country IN (
        SELECT country
        FROM public.users
        GROUP BY country
        HAVING COUNT(*) >= 2
        LIMIT 5
    )
);

select * from public.users
where age > (
     select AVG(age)
	 from users(
          select
		  age from 
		  users
		  order by age ASC
		  limit 5
	 )
)
