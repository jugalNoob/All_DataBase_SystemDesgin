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