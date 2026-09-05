SELECT name, age, COUNT(*)
FROM public.users
GROUP BY name, age;


| name  | age |
| ----- | --: |
| Jugal |  26 |
| Rahul |  25 |
| Jugal |  27 |
| Amit  |  30 |
| Rahul |  28 |
| Jugal |  26 |


1. GROUP BY name, age

This says:

Create a group when both name AND age are the same.

PostgreSQL sees:

Jugal + 26
Jugal + 27
Jugal + 26  ← same as first Jugal + 26

Rahul + 25
Rahul + 28

Amit + 30

So internally the groups become:

Group 1 → Jugal, 26
           Jugal, 26

Group 2 → Jugal, 27

Group 3 → Rahul, 25

Group 4 → Rahul, 28

Group 5 → Amit, 30
2. COUNT(*)

Then COUNT(*) counts how many rows are inside each group.

Jugal + 26 → 2 rows
Jugal + 27 → 1 row
Rahul + 25 → 1 row
Rahul + 28 → 1 row
Amit  + 30 → 1 row

Final result:


| name  | age | count |
| ----- | --: | ----: |
| Jugal |  26 |     2 |
| Jugal |  27 |     1 |
| Rahul |  25 |     1 |
| Rahul |  28 |     1 |
| Amit  |  30 |     1 |


The easiest way to remember
GROUP BY name

➡️ Same name = same group.

GROUP BY name, age

➡️ Same name AND age = same group.

For example:

Jugal 26
Jugal 26  → same group → COUNT = 2

Jugal 27  → different age → different group → COUNT = 1

So GROUP BY name, age is basically saying:

"Give me one group for every unique name + age combination."




So the key rule is:

GROUP BY name → same name = same group, regardless of age.
GROUP BY name, age → same name + same age = same group.


