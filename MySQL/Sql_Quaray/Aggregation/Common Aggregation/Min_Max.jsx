1. COUNT(*)

Counts total rows.

SELECT * FROM public.users


SELECT COUNT(*) FROM public.users;

Output:

3



2. COUNT(column)

Counts only NOT NULL values.

SELECT COUNT(salary) FROM public.users;

If one salary is NULL:

salary
20000
NULL
40000

Output:

2





3. SUM(column)

Adds numbers.

SELECT SUM(salary) FROM public.users;

Output:

90000


4. AVG(column)

Finds average.

SELECT AVG(age) FROM public.users;

Calculation:

(22 + 25 + 30) / 3

Output:

25.66


5. MIN(column)

Smallest value.

SELECT MIN(age) FROM public.users;

Output:

22


6. MAX(column)

Largest value.

SELECT MAX(salary) FROM public.users;

Output:

40000


Using Multiple Functions Together
SELECT
COUNT(*) ,
SUM(salary),
AVG(age),
MIN(age),
MAX(age)
FROM public.users;

| count | sum   | avg   | min | max |
| ----- | ----- | ----- | --- | --- |
| 3     | 90000 | 25.66 | 22  | 30  |




Using GROUP BY
SELECT age, COUNT(*)
FROM public.users
GROUP BY age;

Counts users per age.

| age | count |
| --- | ----- |
| 22  | 1     |
| 25  | 1     |
| 30  | 1     |
