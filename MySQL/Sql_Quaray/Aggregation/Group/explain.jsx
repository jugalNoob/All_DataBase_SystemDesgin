💡 Easy Real-Life Example
SELECT user_id, SUM(amount) AS total
FROM orders
WHERE status = 'completed'
GROUP BY user_id
HAVING SUM(amount) > 500
ORDER BY total DESC
LIMIT 3;

👉 Meaning:

Only completed orders
Group by user
Show users who spent > 500
Sort highest spenders
Show top 3

🧠 FINAL MEMORY TRICK
SELECT → what
FROM → where from
WHERE → filter
GROUP BY → group
HAVING → filter groups
ORDER BY → sort
LIMIT → restrict