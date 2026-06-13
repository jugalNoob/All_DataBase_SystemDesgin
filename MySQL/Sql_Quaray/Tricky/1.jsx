select name,Count(age) from public.users
Group by name 
Having COUNT(age)>1


