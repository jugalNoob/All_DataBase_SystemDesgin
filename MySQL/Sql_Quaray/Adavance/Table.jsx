| Feature     | Subquery              | CTE                         | Temp Table                  |
| ----------- | --------------------- | --------------------------- | --------------------------- |
| Scope       | Inside one query      | Inside one query            | Session / connection        |
| Reuse       | ❌ No                  | ⚠️ Yes (within query)       | ✅ Yes (multiple queries)    |
| Performance | Fast for simple cases | Sometimes optimized/inlined | Fast for repeated heavy use |
| Storage     | None                  | None / temporary            | Disk or memory              |
| Debugging   | Hard                  | Easy                        | Very easy                   |
| Best for    | Simple filters        | Complex query breakdown     | Large pipelines / reuse     |




🔥 5. Performance intuition (very important)
Subquery
Good for single-use logic
CTE
Good for readability + multi-step logic
Temp Table
Good for performance + reuse + large datasets




⚠️ 6. Important PostgreSQL behavior (INTERVIEW TRICK)
Old PostgreSQL:
CTE = MATERIALIZED (always stored temporarily)
slower sometimes
New PostgreSQL (12+):
CTE = INLINE by default (optimized like subquery)

👉 So:

CTE ≈ Subquery (performance-wise in modern DBs)
🧠 7. Final mental model
Subquery  → quick one-shot logic
CTE       → readable step-by-step logic
Temp Table→ reusable performance optimization layer
🔥 8. When to use what (real production rule)
Use SUBQUERY when:
simple filter
single use
small dataset
Use CTE when:
query is complex
multiple logical steps
joins + transformations
Use TEMP TABLE when:
data reused multiple times
heavy aggregation
ETL / analytics / reporting pipelines
performance critical APIs

