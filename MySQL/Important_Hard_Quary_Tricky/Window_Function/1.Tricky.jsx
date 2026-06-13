1. ROW_NUMBER()

Table:

id	name	salary
1	A	5000
2	B	7000
3	C	7000

Query:

SELECT
    name,
    salary,
    ROW_NUMBER() OVER (
        ORDER BY salary DESC
    ) AS rn
FROM employees;

Output:

B 7000 1
C 7000 2
A 5000 3
Trick
ROW_NUMBER() never gives duplicate numbers.
2. RANK()
SELECT
    name,
    salary,
    RANK() OVER (
        ORDER BY salary DESC
    ) AS rnk
FROM employees;

Output:

B 7000 1
C 7000 1
A 5000 3
Trick
Rank skips numbers after a tie.

Notice:

1
1
3

No rank 2.

3. DENSE_RANK()
SELECT
    name,
    salary,
    DENSE_RANK() OVER (
        ORDER BY salary DESC
    ) AS drnk
FROM employees;

Output:

B 7000 1
C 7000 1
A 5000 2
Trick
No gaps in ranking.
Interview Favorite
ROW_NUMBER()
1 2 3

RANK()
1 1 3

DENSE_RANK()
1 1 2
4. Second Highest Salary
SELECT *
FROM (
    SELECT *,
           DENSE_RANK() OVER (
               ORDER BY salary DESC
           ) rnk
    FROM employees
) t
WHERE rnk = 2;

Very common question.

5. Third Highest Salary
SELECT *
FROM (
    SELECT *,
           DENSE_RANK() OVER (
               ORDER BY salary DESC
           ) rnk
    FROM employees
) t
WHERE rnk = 3;
6. Top 3 Salaries
SELECT *
FROM (
    SELECT *,
           DENSE_RANK() OVER (
               ORDER BY salary DESC
           ) rnk
    FROM employees
) t
WHERE rnk <= 3;
7. Top 3 Salaries Per Department

Table:

name	dept	salary
A	IT	100
B	IT	200
C	IT	300
D	HR	100
E	HR	200
SELECT *
FROM (
    SELECT *,
           DENSE_RANK() OVER (
               PARTITION BY dept
               ORDER BY salary DESC
           ) rnk
    FROM employees
) t
WHERE rnk <= 3;
Trick
PARTITION BY resets ranking for each department.
8. Running Total

Table:

id	amount
1	100
2	200
3	300
SELECT
    id,
    amount,
    SUM(amount) OVER (
        ORDER BY id
    ) AS running_total
FROM sales;

Output:

100
300
600
9. Previous Row Value (LAG)
SELECT
    month,
    sales,
    LAG(sales) OVER (
        ORDER BY month
    ) AS previous_sales
FROM sales;

Output:

Jan 100 NULL
Feb 200 100
Mar 300 200
Trick
LAG() looks backward.
10. Next Row Value (LEAD)
SELECT
    month,
    sales,
    LEAD(sales) OVER (
        ORDER BY month
    ) AS next_sales
FROM sales;

Output:

Jan 100 200
Feb 200 300
Mar 300 NULL
Trick
LEAD() looks forward.