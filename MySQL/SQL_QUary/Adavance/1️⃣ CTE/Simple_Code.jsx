//Single Filter 

WITH filter AS (
    SELECT *
    FROM public.users
    WHERE age > 20
)
SELECT *
FROM filter;


Double 