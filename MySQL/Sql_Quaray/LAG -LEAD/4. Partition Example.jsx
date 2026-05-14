🧠 4. Partition Example (Per user)

SELECT user_id, date, amount,

       LAG(amount) OVER (PARTITION BY user_id ORDER BY date) AS prev
FROM orders;

👉 Each user gets their own “previous value”