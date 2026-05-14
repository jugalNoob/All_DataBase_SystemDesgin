🧠 1. ROW_NUMBER() → “Unique rank (no ties)”

SELECT user_id, amount,

       ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY amount DESC) AS rn
FROM orders;

✔ Output (user 1):

200 → 1
200 → 2
100 → 3

👉 Even if values are same → different numbers
👉 Always unique ranking