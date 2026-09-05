Why? COUNT(age) doesn't count NULL ages, 
while COUNT(*) counts every row in each group.




select name, count(name) from public.users
group by name


2.

SELECT name, age, COUNT(age) AS age_count
FROM public.users
GROUP BY name, age;
COUNT(*) is usually better
SELECT name, age, COUNT(*) AS user_count
FROM public.users
GROUP BY name, age;

Why? COUNT(age) doesn't count NULL ages, 
while COUNT(*) counts every row in each group.

| name  | age |
| ----- | --: |
| Jugal |  26 |
| Jugal |  26 |
| Rahul |  25 |
| Rahul |  25 |
| Rahul |  25 |

| name  | age | age_count |
| ----- | --: | --------: |
| Jugal |  26 |         2 |
| Rahul |  25 |         3 |



3 .

SELECT name, age, COUNT(age) AS age_count
FROM public.users
WHERE age = 22
GROUP BY name, age;

