🧠 6. Default value instead of NULL
LAG(amount, 1, 0) OVER (ORDER BY date)

👉 If no previous row → return 0 instead of NULL