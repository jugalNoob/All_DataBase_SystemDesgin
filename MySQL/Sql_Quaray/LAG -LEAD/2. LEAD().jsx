🧠 2. LEAD() → “Next row value”

SELECT date, amount,

       LEAD(amount) OVER (ORDER BY date) AS next_amount
       
FROM orders;

✔ Output:

date        amount   next_amount
01-01       100      150
01-02       150      120
01-03       120      NULL