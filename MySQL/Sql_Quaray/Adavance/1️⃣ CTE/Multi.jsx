🧠 Your two queries
1) Query A (independent CTEs)
WITH adult AS (
    SELECT *
    FROM public.users
    WHERE age >= 18
),
minor AS (
    SELECT *
    FROM public.users
    WHERE age < 18
)
SELECT * FROM minor;
🔴 What happens here?
public.users is scanned TWICE
One scan for adult
One scan for minor

👉 No reuse between CTEs
👉 No optimization benefit





2) Query B (dependent CTE chain)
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
🟢 What happens here?
users scanned ONCE
Result reused by next CTE (adults → rich_adults)

👉 This is a pipeline
👉 Better optimization potential
👉 Less repeated filtering




⚡ So which one is “profitable”?
🟢 Query B is better (in most cases)


| Factor           | Query A         | Query B             |
| ---------------- | --------------- | ------------------- |
| Table scans      | ❌ 2 times       | ✅ 1 time            |
| Reusability      | ❌ no            | ✅ yes               |
| Performance      | ❌ worse         | ✅ better            |
| Optimization     | ❌ limited       | ✅ good              |
| Real-world usage | basic filtering | analytics pipelines |




🚨 BUT IMPORTANT (INTERVIEW TRICK)

PostgreSQL may optimize CTE differently depending on version:

Old PostgreSQL (≤ 11)
CTE = optimization fence
Forces materialization
Can be slower
New PostgreSQL (≥ 12)
CTE can be inlined
Optimizer may merge queries

👉 So actual performance depends on:

version
indexes
query plan
🧠 Real performance truth
❗ Query B is conceptually better because:
You are building a data pipeline
Each step filters previous result
Less repeated work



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