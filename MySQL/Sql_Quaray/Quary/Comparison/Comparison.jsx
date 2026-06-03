| MongoDB Operator                         | SQL Equivalent | Example SQL                                             |
| ---------------------------------------- | -------------- | ------------------------------------------------------- |
| `$eq` (equals)                           | `=`            | `SELECT * FROM table WHERE age = 30;`                   |
| `$ne` (not equals)                       | `!=` or `<>`   | `SELECT * FROM table WHERE color <> 'red';`             |
| `$gt` (greater than)                     | `>`            | `SELECT * FROM table WHERE price > 10;`                 |
| `$gte` (greater than or equal)           | `>=`           | `SELECT * FROM table WHERE score >= 90;`                |
| `$lt` (less than)                        | `<`            | `SELECT * FROM table WHERE quantity < 100;`             |
| `$lte` (less than or equal)              | `<=`           | `SELECT * FROM table WHERE quantity <= 100;`            |
| `$in` (matches any in array)             | `IN (...)`     | `SELECT * FROM table WHERE category IN ('A', 'B');`     |
| `$nin` (does **not** match any in array) | `NOT IN (...)` | `SELECT * FROM table WHERE category NOT IN ('A', 'B');` |



SELECT *
FROM public.users
WHERE age BETWEEN 21 AND 29
  AND name ILIKE 'R%'
ORDER BY age ASC
LIMIT 2;


00::-->>

select * from public.users
where age  between 20 AND 30



1:: --->
select * from public.users
where age >20 and age <30 and  name ILIKE 'R%'
ORDER BY age ASC
LIMIT 2


00::
SELECT *
FROM public.users
WHERE age BETWEEN 21 AND 29
  AND name ILIKE 'R%'
ORDER BY age ASC
LIMIT 2;



2::--->>

select * from public.users
where age != 20



3::--->

select * from public.users
where age > 20 or age  < 30



4::--->>
select * from public.users
where age >= 20




:::-----::::::::::::::::::::::::
select * from public.users
WHERE age IN (20,25,30)

