🚀 Summary in one line:

👉 OVER() means:

“Do calculation across all rows, but don’t 
remove any row from output”




🧠 What are Window Functions?

👉 They calculate values across rows but do NOT merge rows (unlike GROUP BY).

FUNCTION() OVER (PARTITION BY ... ORDER BY ...)

PARTITION BY → make groups (like GROUP BY, but keeps rows)

ORDER BY → define ranking/order inside each group


::::::::::::::::

Good question — this is the core idea of window functions.

🧠 What is a Window Function?

A window function is a SQL function that:

performs a calculation across multiple rows
but still keeps all original rows in the result

So instead of collapsing rows (like GROUP BY), 
it adds extra calculated columns.


🧠 Sample Data (orders)


| user_id | amount |
| ------- | ------ |
| 1       | 100    |
| 1       | 200    |
| 1       | 200    |
| 2       | 300    |
| 2       | 150    |



