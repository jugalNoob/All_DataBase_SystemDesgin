
SELECT * FROM public.users
where age != 20
ORDER by age DESC
LIMIT 5 offset 1



OFFSET (Skip Rows)

Skip the first 5 rows:

SELECT *
FROM public.users
WHERE age != 20
ORDER BY age DESC
OFFSET 5;
LIMIT + OFFSET

Get 10 records after skipping the first 5:

SELECT *
FROM public.users
WHERE age != 20
ORDER BY age DESC
LIMIT 10
OFFSET 5;
Example

Suppose ages after sorting are:

50
48
45
40
38
35
30
28
25
22

Query:

SELECT *
FROM public.users
ORDER BY age DESC
LIMIT 3 OFFSET 2;

Execution:

Sorted:
50  ← row 1
48  ← row 2
45  ← row 3
40  ← row 4
38  ← row 5
...
OFFSET 2 → skip 50, 48
LIMIT 3 → return 45, 40, 38

Result:

45
40
38
