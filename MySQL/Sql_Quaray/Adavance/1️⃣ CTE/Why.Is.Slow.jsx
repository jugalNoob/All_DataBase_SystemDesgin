Good — this is one of the most important real PostgreSQL interview traps.

CTE is not always better. In some cases, it becomes slower than a simple WHERE query.

⚠️ When CTE becomes slower than WHERE
🔥 Case 1: CTE forces “materialization” (PostgreSQL ≤ 11)

In older PostgreSQL versions:

CTE = optimization fence (acts like a temporary table)

Example
WITH filter AS (
    SELECT *
    FROM public.users
    WHERE age > 18
)
SELECT *
FROM filter
WHERE salary > 50000;
❌ What happens internally
PostgreSQL runs CTE first:
scans full table
stores result in memory/temp disk
Then second filter runs:
scans again from temp result

👉 So you get 2-step execution + storage overhead

🆚 Compare with WHERE version
SELECT *
FROM public.users
WHERE age > 18
  AND salary > 50000;
✔ Execution:
single scan
single filter
optimizer can push conditions into index scan
🚀 Result:
Query type	Performance
CTE (old PG)	❌ slower
WHERE query	✅ faster
🔥 Case 2: CTE breaks index optimization
Example:
WITH filter AS (
    SELECT *
    FROM public.users
    WHERE age > 18
)
SELECT *
FROM filter
WHERE salary > 50000;
❌ Problem:

Because data is already “materialized” in CTE:

PostgreSQL may NOT use index on salary
It scans temporary result instead
✔ WHERE version:
SELECT *
FROM public.users
WHERE age > 18
  AND salary > 50000;

👉 Index can be used on BOTH:

age
salary
🔥 Case 3: Large dataset + unused columns
WITH filter AS (
    SELECT *
    FROM public.users
)
SELECT age
FROM filter
WHERE age > 18;
❌ Problem:
CTE selects full row (*)
loads unnecessary columns into memory
increases I/O + memory usage
✔ Better version:
SELECT age
FROM public.users
WHERE age > 18;
🔥 Case 4: Multiple CTE scans
WITH a AS (
    SELECT * FROM users WHERE age > 18
),
b AS (
    SELECT * FROM users WHERE age > 18
)
SELECT * FROM a JOIN b ON a.id = b.id;
❌ Problem:
same table scanned twice
duplication of work
🚀 Modern PostgreSQL (12+ improvement)

Now PostgreSQL:

CTE can be inlined (optimized like WHERE)

But…

⚠️ CTE still becomes slower when:
you force materialization
you use VOLATILE functions
large intermediate dataset is created
repeated scanning happens
🧠 Simple mental rule
✔ Use WHERE when:
single-step filtering
performance critical query
index usage matters
✔ Use CTE when:
multi-step logic
readability matters
reuse intermediate results
analytics pipelines
🔥 Real interview answer (FAANG style)

CTE can become slower than WHERE when it forces materialization, prevents predicate pushdown, or creates large intermediate result sets that break index optimization and increase I/O overhead.

🚀 Bonus: Best hybrid pattern

Instead of full CTE:

WITH base AS (
    SELECT id, age, salary
    FROM users
    WHERE age > 18
)
SELECT *
FROM base
WHERE salary > 50000;

👉 Still controlled, but optimized

🔥 If you want next level