🧠 What is Running Total?

👉 Running total means:

“Keep adding values step by step as rows go down”

Like a bank balance:

Day 1 → 100
Day 2 → 100 + 50 = 150
Day 3 → 150 + 30 = 180
📌 Basic Query Pattern
SUM(amount) OVER(PARTITION BY customer ORDER BY date)
🪟 Meaning of each part
1. PARTITION BY

👉 Split data into groups (like customers)

2. ORDER BY

👉 Arrange rows inside each group (important for sequence)

3. SUM() OVER(...)

👉 Calculate cumulative sum step-by-step

📊 Example Table

| customer | date   | amount |
| -------- | ------ | ------ |
| A        | 01-Jan | 100    |
| A        | 02-Jan | 50     |
| A        | 03-Jan | 30     |
| B        | 01-Jan | 200    |
| B        | 02-Jan | 100    |



🔥 Query
SELECT
    customer,
    date,
    amount,
    SUM(amount) OVER(
        PARTITION BY customer
        ORDER BY date
    ) AS running_total
FROM payments;
🧠 Step-by-step logic
Customer A:
date	amount	running total
01-Jan	100	100
02-Jan	50	150
03-Jan	30	180

👉 It keeps adding as time goes forward

Customer B:
date	amount	running total
01-Jan	200	200
02-Jan	100	300
⚠️ VERY IMPORTANT INTERVIEW POINT
Without ORDER BY:
SUM(amount) OVER(PARTITION BY customer)

👉 Result:
Same total repeated (no running logic)

With ORDER BY:
SUM(amount) OVER(PARTITION BY customer ORDER BY date)

👉 Result:
Cumulative / step-by-step calculation

🧠 Easy Analogy
PARTITION BY = buckets

👉 Each customer gets a separate bucket

ORDER BY = timeline

👉 Inside bucket, arrange by time

SUM OVER = accumulating counter

👉 Keep adding as you move down

📌 Visual Concept

Customer A bucket:

Row 1 → 100
Row 2 → 100 + 50
Row 3 → 150 + 30
🔥 Real-world use cases
Bank balance tracking
Sales growth per month
User activity tracking
Revenue progression
Kafka event processing metrics
⚡ Bonus (VERY IMPORTANT)

Window function default behavior:

Without frame:
SUM(amount) OVER(PARTITION BY customer ORDER BY date)

👉 In many DBs, this becomes:
“running total from start to current row”

Advanced (interview level):
SUM(amount) OVER(
    PARTITION BY customer
    ORDER BY date
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
)

👉 Explicit definition of running total window

🚀 One-line summary

👉 PARTITION BY = separate groups
👉 ORDER BY = sequence inside group
👉 SUM OVER = cumulative calculation step-by-step