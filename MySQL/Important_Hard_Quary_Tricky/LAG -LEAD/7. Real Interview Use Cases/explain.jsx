🧠 7. Real Interview Use Cases


🔥 (1) Find increasing sales
SELECT *
FROM (
  SELECT date, amount,
         LAG(amount) OVER (ORDER BY date) AS prev
  FROM orders
) t
WHERE amount > prev;


🔥 (2) First order per user

SELECT *
FROM (
  SELECT user_id, date,
         LAG(date) OVER (PARTITION BY user_id ORDER BY date) AS prev
  FROM orders
) t
WHERE prev IS NULL;



🔥 (3) Session gap (advanced real use)

👉 “Find gap > 1 day”

SELECT date,
       date - LAG(date) OVER (ORDER BY date) AS gap
FROM orders;
🚀 Final Easy Memory
LAG → look back
LEAD → look forward
💡 When to use

Use LAG/LEAD when:

Compare current vs previous
Detect trends
Find gaps
Time-series analysis