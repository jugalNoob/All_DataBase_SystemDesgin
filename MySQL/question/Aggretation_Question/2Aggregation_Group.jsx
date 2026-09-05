| name | age  |
| ---- | ---- |
| A    | 20   |
| A    | 25   |
| B    | 30   |
| B    | NULL |
| C    | 40   |

1) select name, count(age) from public.user


This is not correct in normal SQL 
because you are selecting name, 
but name is not inside an aggregate
function and there is no GROUP BY.


SQL does not know which name to show with the count.

Correct version:

SELECT name, COUNT(age)
FROM public.user
GROUP BY name;



2) select name, count(age) from public.user group by name

This means:

make separate groups for each name
count how many non-NULL age values each name has

Using the example table:

A has ages 20, 25 → count = 2
B has ages 30, NULL → count = 1
C has age 40 → count = 1

Result:

name	count(age)
A	2
B	1
C	1



3) select name, count(age) from public.user group by name, age

This means grouping by both name and age.

So rows are separated by each unique (name, age) pair.

Example groups:

(A, 20)
(A, 25)
(B, 30)
(B, NULL)
(C, 40)

Then COUNT(age) counts non-NULL ages inside each pair.

This is useful when you want very 
specific grouping, but usually
 it gives more rows.


 4) select name, count(age) from public.user group by age

This is usually not valid in
 standard SQL because you selected name, but you did not group by name.

SQL cannot choose one name for each age group.

Correct idea would be:

SELECT age, COUNT(name)
FROM public.user
GROUP BY age;

That would mean:

group by age
count how many names exist for each age




5) select name, count(name) from public.user group by name

This is valid.

It means:

group rows by name
count how many non-NULL name values each group has

Since every group is already
 made by name, usually the count
  becomes the number of rows for each name.

Example:

name	count(name)
A	2
B	2
C	1

If name is never NULL, then
 COUNT(name) is basically
  counting rows in each name group.




  Thought for a second

Here is a tiny row-by-row visual.

Example table
row	name	age
1	A	20
2	A	25
3	B	20
4	B	30
5	C	30
1) GROUP BY name

Rows with the same name go together.

group	rows included	count(age)
A	1, 2	2
B	3, 4	2
C	5	1
2) GROUP BY age

Rows with the same age go together.

group	rows included	count(name)
20	1, 3	2
25	2	1
30	4, 5	2
3) GROUP BY name, age

Rows are grouped by the pair (name, age).

group	rows included	count(*)
(A, 20)	1	1
(A, 25)	2	1
(B, 20)	3	1
(B, 30)	4	1
(C, 30)	5	1
Easy idea
GROUP BY name → same names together
GROUP BY age → same ages together
GROUP BY name, age → same name and age together

A useful rule: every column in SELECT must either be in GROUP BY or be inside an aggregate like COUNT(), SUM(), AVG(), MIN(), MAX().




1: select name,count(age) from public.user 


2: select name,count(age) from public.user 
group by name 


2: select name,count(age) from public.user 
group by name , age 

2: select name,count(age) from public.user 
group by age 

2: select name,count(name) from public.user 
group by name