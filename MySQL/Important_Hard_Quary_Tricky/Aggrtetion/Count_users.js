Rule to remember
✅ COUNT(*) → Count rows.
✅ COUNT(column) → Count non-NULL values in that specific column.



id	name	age
1	Jugal	25
2	Karan	20
3	Rahul	30
4	Amit	NULL
5	John	28

There are 5 rows.

1. COUNT(*)
SELECT COUNT(*)
FROM public.users;

Result:

5
Why?

COUNT(*) counts every row, even if some columns contain NULL.




2. COUNT(age)

SELECT COUNT(age)

FROM public.users;

Result:

4
Why?

COUNT(age) counts only the rows where age is NOT NULL.

Since one row has:

age = NULL

it is not counted.