
1::))

SELECT * FROM public.users
ORDER BY age;


ASC → Smallest to Biggest
SELECT * FROM public.users
ORDER BY age ASC;

Same as default.




2::))
Sort by Multiple Columns

SELECT * FROM public.users
ORDER BY age DESC, name ASC;

Meaning:

First sort by age
Then same ages sorted by name