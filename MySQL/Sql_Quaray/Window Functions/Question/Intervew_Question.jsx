| Function     | Behavior                          |
| ------------ | --------------------------------- |
| ROW_NUMBER() | Unique numbering (no ties)        |
| RANK()       | Same rank for ties, skips numbers |
| DENSE_RANK() | Same rank for ties, no skipping   |


ROW_NUMBER()
1 A 40
2 B 40
3 C 30
RANK()
1 A 40
1 B 40
3 C 30
DENSE_RANK()
1 A 40
1 B 40
2 C 30


🚀 FINAL SUMMARY (MEMORY TRICK)

👉 OVER() = whole table
👉 PARTITION BY = group-wise calculation
👉 ORDER BY = sequence inside group
👉 ROW_NUMBER = unique ranking
👉 RANK = tied rank with gaps
👉 DENSE_RANK = tied rank without gaps



🧠 WINDOW FUNCTIONS — INTERVIEW QUESTIONS & ANSWERS
🔹 1. What is a Window Function?
❓ Question:

What is a window function in SQL?

✅ Answer:

A window function performs calculations across multiple rows without collapsing them into a single row.

👉 It keeps all rows and adds extra computed values.

🔹 2. What is OVER()?
❓ Question:

What does OVER() mean?

✅ Answer:

OVER() defines the window (set of rows) on which the function works.

👉 If empty:

AVG(age) OVER()

➡ It means: use the entire table as one window

🔹 3. What is PARTITION BY?
❓ Question:

What does PARTITION BY do?

✅ Answer:

It divides rows into groups (partitions) and applies the window function separately in each group.

Example:

AVG(age) OVER(PARTITION BY name)

👉 Each name gets its own average.

🔹 4. Difference: OVER() vs OVER(PARTITION BY)
❓ Question:

What is the difference between them?

✅ Answer:

| Feature           | OVER()                  | PARTITION BY        |
| ----------------- | ----------------------- | ------------------- |
| Groups data?      | ❌ No                    | ✅ Yes               |
| Calculation scope | Whole table             | Group-wise          |
| Result            | Same value for all rows | Different per group |



🔹 5. What is ORDER BY inside OVER()?
❓ Question:

Why do we use ORDER BY in window functions?

✅ Answer:

It defines the sequence of rows inside a partition.

Used for:

Running total
Ranking
Cumulative calculations
🔹 6. What is Running Total?
❓ Question:

What is a running total?

✅ Answer:

A running total is a cumulative sum that increases step-by-step.

Example:

SUM(amount) OVER(PARTITION BY user ORDER BY date)

👉 Keeps adding values over time.

🔹 7. What is ROW_NUMBER()?
❓ Question:

What does ROW_NUMBER() do?

✅ Answer:

It assigns a unique sequential number to each row based on sorting.

Example:

ROW_NUMBER() OVER(ORDER BY age DESC)

👉 1, 2, 3, 4...

🔹 8. ROW_NUMBER vs RANK vs DENSE_RANK
❓ Question:

What is the difference?

| Function   | Behavior                               |
| ---------- | -------------------------------------- |
| ROW_NUMBER | Unique numbers always                  |
| RANK       | Same rank for ties, skips next numbers |
| DENSE_RANK | Same rank for ties, no skipping        |




Example


| name | age |
| ---- | --- |
| A    | 40  |
| B    | 40  |
| C    | 30  |


ROW_NUMBER:
1, 2, 3
RANK:
1, 1, 3
DENSE_RANK:
1, 1, 2
🔹 9. Why use window functions instead of GROUP BY?
❓ Question:

Why not use GROUP BY?

| GROUP BY                       | WINDOW FUNCTION   |
| ------------------------------ | ----------------- |
| Removes rows                   | Keeps rows        |
| Returns aggregated result only | Adds extra column |
| Less flexible                  | Very flexible     |


🔹 10. Real Use Cases
❓ Question:

Where are window functions used?

✅ Answer:
Ranking users
Running totals (bank, sales)
Top N records
Analytics dashboards
Event tracking (Kafka, logs)
🔥 BONUS INTERVIEW QUESTION
❓ Find top 2 salaries per department