| Function               | Example                                   | Notes                     |
| ---------------------- | ----------------------------------------- | ------------------------- |
| COUNT(*)               | `COUNT(*)`                                | Counts all rows           |
| COUNT(col)             | `COUNT(amount)`                           | Ignores NULLs             |
| COUNT(DISTINCT col)    | `COUNT(DISTINCT user_id)`                 | Counts unique values      |
| SUM(col)               | `SUM(amount)`                             | Adds numeric values       |
| AVG(col)               | `AVG(amount)`                             | Average of numeric values |
| MIN(col)               | `MIN(amount)`                             | Minimum value             |
| MAX(col)               | `MAX(amount)`                             | Maximum value             |
| GROUP BY               | `GROUP BY user_id`                        | Aggregate per group       |
| HAVING                 | `HAVING SUM(amount) > 200`                | Filter groups             |
| WINDOW FUNCTIONS       | `SUM(amount) OVER (PARTITION BY user_id)` | Per-row aggregation       |
| ARRAY_AGG / STRING_AGG | `ARRAY_AGG(amount)`                       | PostgreSQL-specific       |




👉 Aggregation Functions:

COUNT → count
SUM → total
AVG → average
MIN → smallest
MAX → largest

👉 Aggregation Usage Types:

Global → whole table
Grouped → GROUP BY
Conditional → CASE