1::
SELECT name, COUNT(name)  FROM public.users
GROUP BY name;





2:::
SELECT id, name
FROM users
GROUP BY id, name;


3::
SELECT  age, COUNT(age)
FROM public.users
GROUP BY age;

4::
SELECT age, COUNT(age)
FROM public.users
GROUP BY age
HAVING AVG(age) > 25
ORDER BY age DESC;





1:: )) 
SELECT name, COUNT(*)
FROM users
GROUP BY name;


2:: )) 
SELECT user_id, SUM(amount)
FROM orders
GROUP BY user_id;

3::))

GROUP BY Example
SELECT city, COUNT(*) 
FROM users
GROUP BY city;

Result:



SELECT name, COUNT(name)  FROM public.users
GROUP BY name;





SELECT id, name
FROM users
GROUP BY id, name;



SELECT  age, COUNT(age)
FROM public.users
GROUP BY age;

SELECT age, COUNT(age)
FROM public.users
GROUP BY age

HAVING AVG(age) > 25
ORDER BY age DESC;



SELECT name, age, COUNT(*)
FROM public.users
GROUP BY name, age
ORDER BY age ASC;




SELECT age, Count(age) FROM public.users
Group By age 
HAVING MAX(age) > 20
ORDER BY age ASC



/// ---- Whta is differnet -------------------------->>


SELECT age, COUNT(*) AS total
FROM public.users
WHERE age > 20
GROUP BY age
ORDER BY age ASC;