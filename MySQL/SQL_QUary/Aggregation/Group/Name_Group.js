| name  | age |
| ----- | --: |
| Jugal |  26 |
| Rahul |  25 |
| Jugal |  27 |
| Amit  |  30 |
| Rahul |  28 |
| Jugal |  26 |



You want duplicate names to become one row, and count how many records each name has.

Use:

SELECT name, COUNT(age)
FROM public.users
GROUP BY name;

Result:

name	count
Jugal	3
Rahul	2
Amit	1
How it works
GROUP BY name

means:

"Put all rows having the same name together."

So:

Jugal → Jugal → Jugal
Rahul → Rahul
Amit

Then:

COUNT(age)

means:

"Count how many non-NULL age values are inside each name group."

So:

Jugal → 3 ages → COUNT = 3
Rahul → 2 ages → COUNT = 2
Amit  → 1 age  → COUNT = 1
Important difference: COUNT(age) vs COUNT(*)

If you want to count all rows, even when age is NULL:
