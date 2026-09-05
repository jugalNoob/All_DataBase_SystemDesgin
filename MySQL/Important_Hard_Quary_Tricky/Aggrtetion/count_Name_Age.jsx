Your query is valid SQL, but it's important to understand what it actually does.

SELECT name, COUNT(age)
FROM public.users
GROUP BY name;
What does it do?
GROUP BY name creates one group for each unique name.
COUNT(age) counts the number of non-NULL age values for each name.
Example

Suppose your table is:

id	name	age
1	Jugal	25
2	Jugal	30
3	Karan	20
4	Rahul	NULL
5	Rahul	22

Query:

SELECT name, COUNT(age)
FROM users
GROUP BY name;
Output
name	count
Jugal	2
Karan	1
Rahul	1
Why?
Jugal → Ages: 25, 30 → Count = 2
Karan → Age: 20 → Count = 1
Rahul → Ages: NULL, 22 → NULL is ignored → Count = 1
If you want the total rows for each name

Use:

SELECT name, COUNT(*)
FROM users
GROUP BY name;

Output:

name	count
Jugal	2
Karan	1
Rahul	2

Notice Rahul is now 2, because COUNT(*) counts all rows, including the one where age is NULL.

If you want to group by both age and country

You mentioned "check name by age country". If you want counts for each age-country combination, write: