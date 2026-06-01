
:1:

SELECT age, COUNT (age) FROM public.users
GROUP By age
HAVING  MIN (age) > 20

:2:

SELECT age ,COUNT(age) FROM public.users
GROUP BY age 
HAVING  COUNT(age) >= 2
ORDER BY  age  ASC


:3:
SELECT age ,COUNT(age) FROM public.users
GROUP BY age 
HAVING  COUNT(age) < 3
ORDER BY  age  ASC


