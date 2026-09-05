Got it. You want tricky SQL queries without aggregation (COUNT, SUM, AVG, GROUP BY, etc.). These are excellent for fresher interviews.

1. Find Employees Older Than 25
SELECT *
FROM employees
WHERE age > 25;
Trick
>
>=
<
<=

Interviewers often ask the difference.

2. Find Employees Between 20 and 30


SELECT *
FROM employees
WHERE age BETWEEN 20 AND 30;

Equivalent:

SELECT *
FROM employees
WHERE age >= 20
AND age <= 30;
3. Find Names Starting With 'J'
SELECT *
FROM employees
WHERE name LIKE 'J%';

Examples:

John
Jack
Jugal


4. Find Names Ending With 'a'
SELECT *
FROM employees
WHERE name LIKE '%a';

SELECT * FROM public.users
where name ILIKE 'a%'

Examples:

Priya
Neha
Anita
5. Find Names Containing 'an'
SELECT *
FROM employees
WHERE name LIKE '%an%';

SELECT * FROM public.users
where name ILIKE '%a%'


Examples:

Ankit
Sandeep
Karan


6. Find NULL Values

SELECT * FROM public.users
where age is NULL;

SELECT *
FROM employees
WHERE email IS NULL;


Tricky Question

❌ Wrong:

WHERE email = NULL

✅ Correct:

WHERE email IS NULL


7. Find NOT NULL Values
SELECT * FROM public.users
where age is not NULL;


8. Find Multiple Ages
SELECT *
FROM employees
WHERE age IN (20, 25, 30);

Equivalent:

WHERE age = 20
OR age = 25
OR age = 30


9. Exclude Multiple Ages


SELECT *
FROM employees
WHERE age NOT IN (20, 25, 30);


10. Find Employees Without Manager

SELECT * FROM public.users
where age not in  (10 , 22 , 30)



Very common real-world query.