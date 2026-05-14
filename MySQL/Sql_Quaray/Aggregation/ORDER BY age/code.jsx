How it works
SELECT * → fetch all columns

FROM public.users → from users table

WHERE age > 18 → only users older than 18

ORDER BY age → sort by age in ascending order

Ascending vs Descending

Ascending (default)

SELECT * FROM public.users


WHERE age > 18
ORDER BY age ASC;

Descending

SELECT * FROM public.users
WHERE age > 18
ORDER BY age DESC;