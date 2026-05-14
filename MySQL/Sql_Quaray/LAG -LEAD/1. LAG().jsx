🧠 1. LAG() → “Previous row value”

SELECT date, amount,

       LAG(amount) OVER (ORDER BY date) AS prev_amount


FROM orders;


✔ Output:


date        amount   prev_amount
01-01       100      NULL
01-02       150      100
01-03       120      150

👉 First row = NULL (no previous)