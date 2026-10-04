SELECT *
FROM public.users
WHERE age > 30
  AND age > (
    SELECT AVG(age)
    FROM public.users
  );
  

1.Just only name  

SELECT name
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM public.users
);


2. 

SELECT *
FROM public.users
WHERE age > (
    SELECT AVG(age)
    FROM(
        select * from 
		public.users
		Order by age ASC
		limit 5
	)AS JUGAL
);