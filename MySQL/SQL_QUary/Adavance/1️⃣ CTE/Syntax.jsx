WITH adults AS (
    SELECT *
    FROM users
    WHERE age > 30
)
SELECT * FROM adults;

 vs  

SELECT * from  public.users
where age > 30


::--:: 2


WITH adults AS (
    SELECT *
    FROM users
    WHERE age > 30
)
SELECT name, age
FROM adults;


::--:: 3

🔥 Example 2 (multiple CTEs)
WITH adults AS (
    SELECT *
    FROM users
    WHERE age > 30
),
rich_adults AS (
    SELECT *
    FROM adults
    WHERE salary > 50000
)
SELECT *
FROM rich_adults;

👉 You can chain logic step by step.

