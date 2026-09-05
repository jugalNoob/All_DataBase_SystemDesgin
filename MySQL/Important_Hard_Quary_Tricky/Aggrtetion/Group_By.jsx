//check name by age country 

select name, count(age) from public.users
group by name



// check country and country contry  :::::::::::::::::::::::::::::::



select country, count(country) from public.users
group by country



What does it do?
GROUP BY country creates one group for each unique country.
COUNT(country) counts the number of non-NULL country values in each group.
Example

Suppose your table is:

id	name	country
1	Jugal	India
2	Karan	India
3	Rahul	USA

Output
country	count
India	3
USA	1
Canada	1
NULL	0

Notice something interesting:

The NULL country forms its own group.

COUNT(country) returns 0 for that group 
because COUNT(column) ignores NULL.


Easy Rule
GROUP BY country → Make one group for each country.
COUNT(country) → Count only rows where country is not NULL.
COUNT(*) → Count every row in each group.