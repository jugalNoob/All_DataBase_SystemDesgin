| SQL          | MongoDB              |
| ------------ | -------------------- |
| PARTITION BY | `partitionBy`        |
| ORDER BY     | `sortBy`             |
| ROW_NUMBER() | `$documentNumber`    |
| RANK()       | `$rank`              |
| DENSE_RANK() | `$denseRank`         |
| LAG()        | `$shift: { by: -1 }` |
| LEAD()       | `$shift: { by: 1 }`  |



Most Asked Window Function Questions
1. Difference:
   ROW_NUMBER vs RANK vs DENSE_RANK

2. Second Highest Salary

3. Third Highest Salary

4. Top N Salaries

5. Top N Salaries Per Department

6. Running Total

7. LAG()

8. LEAD()

9. Latest Record Per User

10. Ranking Records
Memory Trick
ROW_NUMBER
→ Unique numbering

RANK
→ Same rank, gaps

DENSE_RANK
→ Same rank, no gaps

LAG
→ Previous row

LEAD
→ Next row

PARTITION BY
→ Create groups

ORDER BY
→ Decide ranking order

If an interviewer asks only one window-function question, it's very often:

ROW_NUMBER vs RANK vs DENSE_RANK

Make sure you can explain that difference quickly and clearly.