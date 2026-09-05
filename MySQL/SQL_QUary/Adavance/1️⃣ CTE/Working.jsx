🧠 Your Query
WITH filter AS (
    SELECT *
    FROM public.users
    WHERE age > 18
),


adult AS (
    SELECT *
    FROM filter
    WHERE age < 60
)
SELECT * FROM adult;
⚡ How it actually runs (step-by-step)
✅ Step 1: Build first CTE (filter)
SELECT *
FROM public.users
WHERE age > 18;

👉 Database scans public.users
👉 Keeps only rows where age > 18
👉 Stores result as temporary dataset = filter

Think:

filter = [all users with age > 18]
✅ Step 2: Build second CTE (adult)

Now PostgreSQL uses:

FROM filter

So it works on already filtered data

Then applies:

WHERE age < 60

👉 Now it further filters:

adult = filter + age < 60

So final meaning becomes:

age > 18 AND age < 60
✅ Step 3: Final output
SELECT * FROM adult;

👉 Just returns final computed dataset


🔥 Final execution logic (very important)
Your query becomes logically:
SELECT *
FROM public.users
WHERE age > 18
  AND age < 60;


🧠 Mental model (best way to remember)

Think like pipeline:

public.users
   ↓ (filter CTE)
age > 18
   ↓ (adult CTE)
age < 60
   ↓
final result