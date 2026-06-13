🔹 LEAD()
SELECT
    id,
    name,
    salary,
    LEAD(salary) OVER(ORDER BY id) AS next_salary
FROM employees;

Output:

id	name	salary	next_salary
1	John	1000	1200
2	Mike	1200	1500
3	Sara	1500	NULL
Meaning

For each row:

Look 1 row forward
Return that value
🧠 Memory Trick
LAG  = Look Back 👈
LEAD = Look Ahead 👉
🔥 Compare Current vs Previous Salary
SELECT
    name,
    salary,
    LAG(salary) OVER(ORDER BY id) AS prev_salary,
    salary - LAG(salary) OVER(ORDER BY id) AS difference
FROM employees;

Output:

name	salary	prev_salary	difference
John	1000	NULL	NULL
Mike	1200	1000	200
Sara	1500	1200	300