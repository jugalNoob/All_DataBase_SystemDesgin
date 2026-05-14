🧠 What are LAG / LEAD?

👉 They let you look at another row (previous or next) without joins

LAG(column)  OVER (...)
LEAD(column) OVER (...)
LAG → previous row
LEAD → next row


🧠 Sample Data (orders by date)


| date       | amount |
| ---------- | ------ |
| 2024-01-01 | 100    |
| 2024-01-02 | 150    |
| 2024-01-03 | 120    |


