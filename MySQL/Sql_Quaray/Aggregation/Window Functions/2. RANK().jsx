🧠 2. RANK() → “Same rank, gaps allowed”

SELECT user_id, amount,

       RANK() OVER (PARTITION BY user_id ORDER BY amount DESC) AS rnk
FROM orders;

✔ Output:

200 → 1
200 → 1
100 → 3   ← gap

👉 Same values → same rank
👉 Next rank skips numbers