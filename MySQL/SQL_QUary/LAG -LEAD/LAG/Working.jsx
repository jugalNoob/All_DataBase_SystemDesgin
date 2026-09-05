| id | name  | age | country | salary |
| -- | ----- | --- | ------- | ------ |
| 10 | Ram   | 20  | India   | 500    |
| 11 | Mohan | 21  | India   | 700    |
| 12 | Anku  | 23  | USA     | 900    |
| 13 | Jul   | 22  | India   | 1000   |


Basic Syntax

LAG(column_name)

OVER (ORDER BY column_name)


Example 1: Previous Salary

SELECT
    id,
    name,
    salary,
    LAG(salary) OVER (ORDER BY id) 
    AS previous_salary

FROM users;



| id | name  | salary | previous_salary |
| -- | ----- | ------ | --------------- |
| 10 | Ram   | 500    | NULL            |
| 11 | Mohan | 700    | 500             |
| 12 | Anku  | 900    | 700             |
| 13 | Jul   | 1000   | 900             |


Explanation:

LAG(salary)

For row Jul (1000) it looks one 
row back and returns 900.


xample 2: Difference with Previous Salary

SELECT

    id,
    name,
    salary,
    salary - LAG(salary) OVER (ORDER BY id) AS diff
FROM users;

Output:


| id | name  | salary | diff |
| -- | ----- | ------ | ---- |
| 10 | Ram   | 500    | NULL |
| 11 | Mohan | 700    | 200  |
| 12 | Anku  | 900    | 200  |
| 13 | Jul   | 1000   | 100  |


Example 3: Country-wise Previous Salary

SELECT
    id,
    name,
    country,
    salary,
    LAG(salary) OVER (
        PARTITION BY country
        ORDER BY id
    ) AS previous_salary
FROM users;

Output:

PARTITION BY country country ke hisab se alag
 groups bana deta hai. India ke rows me sirf
  India ka previous salary dekhega.



Advanced Syntax
LAG(salary, 2, 0)
OVER (ORDER BY id)
salary → column
2 → 2 rows piche jao
0 → agar value na mile to 0 return karo

Example:

| id | salary | lag_value |
| -- | ------ | --------- |
| 10 | 500    | 0         |
| 11 | 700    | 0         |
| 12 | 900    | 500       |
| 13 | 1000   | 700       |


