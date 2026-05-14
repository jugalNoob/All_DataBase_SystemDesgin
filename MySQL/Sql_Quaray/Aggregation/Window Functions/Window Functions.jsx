🧠 What are Window Functions?

👉 They calculate values across rows but do NOT merge rows (unlike GROUP BY).

FUNCTION() OVER (PARTITION BY ... ORDER BY ...)

PARTITION BY → make groups (like GROUP BY, but keeps rows)

ORDER BY → define ranking/order inside each group


🧠 Sample Data (orders)


| user_id | amount |
| ------- | ------ |
| 1       | 100    |
| 1       | 200    |
| 1       | 200    |
| 2       | 300    |
| 2       | 150    |



