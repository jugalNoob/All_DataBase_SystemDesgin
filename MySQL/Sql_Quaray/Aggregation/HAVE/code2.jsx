SELECT age, COUNT (age) FROM public.users
GROUP By age
HAVING  MIN (age) > 20