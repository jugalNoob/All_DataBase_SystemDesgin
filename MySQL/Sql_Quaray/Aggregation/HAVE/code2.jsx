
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


::---:::

SELECT age , Count(age) FROM public.users
GROUP BY age
HAVING  MAX(age) > 22
ORDER by age ASC
LIMIT 4
