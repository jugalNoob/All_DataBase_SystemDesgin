select country,count(country) 
from public.users


group by country
HAVING count(age) > 1


// ---->>>

select * from public.users
where age >(
      select 
	  AVG(age)
	  from 
	  public.users
)



//-=-------->>

SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM (
        SELECT age
        FROM public.users
        ORDER BY age ASC
        LIMIT 5
    ) AS top5
);





//----------->>SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM (
       select country,count(country)
	   from public.users
	  

    ) AS top5
);


select * from public.users
where age >(
      select
	  AVG(age)
	  from(
          select
		  age 
		  from public.users
		  ORDER BY age ASC
		  limit 5
	  )
)