select name,Count(age) from public.users
Group by name 
Having COUNT(age)>1



select * from public.users
where age in (10 , 22 , 30)


// How to use between 


select * from public.users
where age  between 20 and 30

// Age not equal 

select * from public.users
where age != 22



// find first sort age  

select * from public.users
order by age ASC
limit 1


//find last age 

select * from public.users
order by age DESC
limit 1




//find last  second one age 

select * from public.users
order by age DESC
offset 1
limit 1



/// multi add Operations 
SELECT *
FROM public.users
WHERE age > 20
  AND age < 30
  AND name = 'jugal';



//or oprationt 
SELECT *
FROM public.users
where age > 20 or age < 30