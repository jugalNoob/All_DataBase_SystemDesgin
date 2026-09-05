The main difference is what you are filtering.

1. HAVING COUNT(age) <= 1
SELECT name, age, COUNT(age) AS age_count
FROM public.users
GROUP BY name, age
HAVING COUNT(age) <= 1;

Here:

FROM → GROUP BY → COUNT → HAVING

You first create groups, then filter those groups.

For example:

name	age
Jugal	22
Jugal	22
Rahul	22
Aman	25
Aman	25

Result:

name	age	count
Rahul	22	1

Why?

Jugal + 22 → count = 2 ❌
Rahul + 22 → count = 1 ✅
Aman + 25 → count = 2 ❌

So HAVING is used for conditions on aggregated/grouped results.

2. WHERE age = 22
SELECT name, age, COUNT(age) AS age_count
FROM public.users
WHERE age = 22
GROUP BY name, age;

Here you filter the individual rows first.

FROM
 ↓
WHERE age = 22
 ↓
GROUP BY
 ↓
COUNT

From the same data:

name	age
Jugal	22
Jugal	22
Rahul	22

Then grouping:

name	age	count
Jugal	22	2
Rahul	22	1
Easy rule

WHERE → filter rows

WHERE age = 22

HAVING → filter groups/aggregates

HAVING COUNT(age) <= 1

You can also use both:

SELECT name, age, COUNT(*) AS age_count
FROM public.users
WHERE age = 22
GROUP BY name, age
HAVING COUNT(*) <= 1;

Meaning:

First find users whose age is 22, group them by name and age, then keep only groups that have 1 or fewer users.