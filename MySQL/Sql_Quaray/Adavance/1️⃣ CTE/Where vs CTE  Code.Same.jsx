Good question — this is exactly where people realize:

“SQL is not about writing less code, it’s about structuring logic.”

Yes, both queries can return the same result, but they are NOT the same in purpose or usage.

✅ 1. Simple query (your first one)
SELECT *
FROM public.users
WHERE age > 18
  AND age < 60;
🧠 Meaning:
One single filter
Direct execution
Best performance in most cases
✔ Use when:
Logic is simple
No reuse needed
No step-by-step processing
🧩 2. CTE version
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
🧠 Meaning:

You are building a pipeline:

filter → age > 18
adult → refine filtered data (age < 60)
final output
🔥 So why use CTE if result is same?
🚀 1. Readability (MOST IMPORTANT)

This is key in real systems:

Step 1: filter valid users
Step 2: apply business rule
Step 3: final output

👉 Easier for humans, not just DB

🚀 2. Complex business logic

Imagine real-world query:

WITH active_users AS (...),
paid_users AS (...),
high_value_users AS (...),
fraud_checked AS (...)
SELECT ...

👉 You cannot manage this cleanly in one WHERE clause

🚀 3. Reuse same dataset multiple times

Example:

WITH base AS (
    SELECT * FROM users WHERE age > 18
)
SELECT * FROM base
UNION
SELECT * FROM base WHERE salary > 50000;

👉 Without CTE = repeated logic

🚀 4. Debugging becomes easy

You can test step by step:

SELECT * FROM filter;
SELECT * FROM adult;

👉 Very important in production debugging

🚀 5. Real system design pipelines

Used in:

Netflix recommendation filters
Amazon product ranking
Fraud detection systems
Event processing pipelines
⚠️ Important truth (interview point)
❗ CTE is NOT always faster

Modern PostgreSQL:

may inline CTE
optimizer may convert both queries into same execution plan

👉 So performance is often SAME

🧠 Final answer (interview ready)
✔ Why use CTE if simple query exists?

Because CTE provides:

better readability
modular logic (step-by-step)
reuse of intermediate results
easier debugging
scalable structure for complex queries
⚡ One-line summary

Simple queries are for machines, CTEs are for humans and complex systems.