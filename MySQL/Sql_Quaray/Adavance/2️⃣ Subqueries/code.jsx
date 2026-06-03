select * from public.users
where age >(
      select AVG(age)
	   from public.users 
)

::::::::::::::::::::


SELECT name
FROM employees
WHERE salary = (
    SELECT MAX(salary)
    FROM employees
);


::00::

SELECT *
FROM public.users
WHERE age >= (
    SELECT AVG(age)
    FROM public.users
);




::::::::::::::::::::::::::::


SELECT name
FROM users
WHERE age > (
    SELECT AVG(age) //this run first all age from user and then check greater then 
    FROM users
);


Find users whose age is greater than the average age of all users.



SELECT name
FROM users
WHERE age > (
    SELECT AVG(age) //this run first all age from user and then check greater then 
    FROM users
);



| name  | age |
| ----- | --- |
| Ram   | 20  |
| Aman  | 30  |
| Shyam | 40  |




Average:

(20 + 30 + 40) / 3 = 30

So subquery returns:

30
Step 2 → Outer Query Runs

Now SQL becomes:

SELECT name
FROM users
WHERE age > 30;

Now it checks each row:



| name  | age | condition |
| ----- | --- | --------- |
| Ram   | 20  | false     |
| Aman  | 30  | false     |
| Shyam | 40  | true      |



name
Shyam
Simple Meaning
1. Calculate average age
2. Compare every user's age against average
3. Return users older than average
Important Concept

This is called a:

Scalar Subquery

Because:

SELECT AVG(age) FROM users

returns only one value.

Internal Visualization
Subquery Result:
30

Main Query:
WHERE age > 30

That is exactly how SQL processes it.



::::::::::::::::::::::::::::::::::::::: -------------------->>


SELECT age
FROM users
GROUP BY age
HAVING age > AVG(age);



Real Backend Usage
Find expensive products
SELECT *
FROM products
WHERE price > (
   SELECT AVG(price)
   FROM products
);