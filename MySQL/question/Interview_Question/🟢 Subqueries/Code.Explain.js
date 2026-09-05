select * from public.users
where age >(
      select AVG(age)
	   from public.users 
)
