LAG() and LEAD() are very important window functions.

Think of them as:

LAG() → Look at the previous row
LEAD() → Look at the next row
🧠 Easy Example

LAG() and LEAD() are very important window functions.

Think of them as:

LAG() → Look at the previous row


LEAD() → Look at the next row


🧠 Easy Example

| id | name | salary |
| -- | ---- | ------ |
| 1  | John | 1000   |
| 2  | Mike | 1200   |
| 3  | Sara | 1500   |


🔹 LAG()

SELECT
    id,
    name,
    salary,
    LAG(salary) OVER(ORDER BY id) AS previous_salary
FROM employees;

Output:


| id | name | salary | previous_salary |
| -- | ---- | ------ | --------------- |
| 1  | John | 1000   | NULL            |
| 2  | Mike | 1200   | 1000            |
| 3  | Sara | 1500   | 1200            |



Meaning

For each row:

Look 1 row backward

Return that value

So for Mike:

Current salary = 1200

Previous salary = 1000


