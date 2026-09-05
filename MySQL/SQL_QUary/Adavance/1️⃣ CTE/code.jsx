WITH filtered AS (
    SELECT *
    FROM public.users
),
adults AS (
    SELECT *
    FROM filtered
    WHERE age >= 18
),
minors AS (
    SELECT *
    FROM filtered
    WHERE age < 18
)
SELECT * FROM minors;

:::::::::::::::::::::::::::::::::::::::

WITH FILTER AS (
    SELECT *
    FROM public.users
    WHERE age > 20
),
ADULT AS (
    SELECT AVG(age) AS average_age
    FROM FILTER
)
SELECT *
FROM ADULT;




WITH FILTER AS (
    SELECT *
    FROM public.users
    WHERE age > 20
),
ADULT AS (
    SELECT
        AVG(age) AS average_age,
        COUNT(*) AS total_users
    FROM FILTER
)
SELECT *
FROM ADULT;