Your data:

name	age
Jugal	26
Rahul	25
Jugal	27
Amit	30
Rahul	28
Jugal	26

Query:

SELECT name, COUNT(age)
FROM public.users
GROUP BY name;
Step 1: GROUP BY name

PostgreSQL groups rows based only on name:

Jugal → (26, 27, 26)
Rahul → (25, 28)
Amit  → (30)

It does not care that Jugal has different ages.

Step 2: COUNT(age)

Now it counts the age values inside each name group:

Jugal → 26, 27, 26 → 3
Rahul → 25, 28      → 2
Amit  → 30          → 1

Result:

name	count
Jugal	3
Rahul	2
Amit	1
Think of GROUP BY like this
GROUP BY name

means:

"Make one group for each unique name."

Then:

COUNT(age)

means:

"Inside each name group, count the ages."

So even though:

Jugal 26
Jugal 27
Jugal 26

have different/same ages, they are all in the same Jugal group because you only said:

GROUP BY name