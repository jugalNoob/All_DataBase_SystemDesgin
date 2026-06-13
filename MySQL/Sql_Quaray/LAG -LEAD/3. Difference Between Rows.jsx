🧠 3. Difference Between Rows (Very Common 🔥)

👉 “Find daily change”

SELECT date, amount,
       amount - LAG(amount) OVER (ORDER BY date) AS diff
FROM orders;

✔ Output:


01-02 → 150 - 100 = +50
01-03 → 120 - 150 = -30