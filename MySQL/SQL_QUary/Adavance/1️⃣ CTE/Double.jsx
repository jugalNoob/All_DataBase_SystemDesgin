public.users
      │
      ▼
filter (age > 20)
      │
      ▼
adult (age < 30)
      │
      ▼
SELECT * FROM adult



WITH filter AS (
    SELECT *
    FROM public.users
    WHERE age > 20
),
adult AS (
    SELECT *
    FROM filter
    WHERE age < 30
)
SELECT *
FROM adult;