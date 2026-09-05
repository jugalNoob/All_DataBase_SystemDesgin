//5 last number Inportant Tricky

SELECT * FROM public.users
ORDER BY age DESC
offset  1
limit 5



//Pagination  Make ---------------->>

SELECT *
FROM users
ORDER BY age ASC
LIMIT 10 OFFSET 0;


//Check first numbers --------------------->>



SELECT *
FROM public.users
ORDER BY age ASC
LIMIT 5;



// --------------->>>>
2. Specific Columns

SELECT name,age FROM public.users
where age >20


// -------------->>
with and operatioon 
3. Age Greater Than 18  <  50

SELECT name,age FROM public.users
where age  > 18  and  age  < 30



4..4. Between

SELECT name,age FROM public.users

where  age between  20 and 30


5.. In show is work 

SELECT name,age FROM public.users

where  age  in  (10 , 22 , 21)


6 .// How to check null and how to remove 

SELECT name,age FROM public.users

where age  is  NULL // check null 

SELECT name,age FROM public.users
where age  is not NULL // Remove Null


7.. Remove Duplicate Valu ::


Remove duplicate values and return
 only unique values.


 SELECT DISTINCT country
 
FROM users;

