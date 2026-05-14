🧠 3. DENSE_RANK() → “Same rank, no gaps”
SELECT user_id, amount,
       DENSE_RANK() OVER (PARTITION BY user_id ORDER BY amount DESC) AS dr
FROM orders;

✔ Output:

200 → 1
200 → 1
100 → 2   ← no gap