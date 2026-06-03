SELECT COUNT(*)
FROM public.users
WHERE age IS NULL;


// --------->>>  if null excit

select * from public.users
where age is NUll


// --------------->> Remove Null 

SELECT *
FROM public.users
WHERE age IS NOT NULL;



⚠️ Interview Trap Insight

Many candidates write:

WHERE age > 20 AND age < 40 AND age IS NOT NULL

Thinking NULL needs extra handling.

But actually:

In comparison operations
 (>, <, BETWEEN), NULL is 
 already excluded automatically.

