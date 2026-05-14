4️⃣ FULL JOIN

Returns everything:

matched rows
unmatched left rows
unmatched right rows
SELECT users.name, orders.product
FROM users
FULL JOIN orders
ON users.id = orders.user_id;
Result Example


| name  | product |
| ----- | ------- |
| Ram   | Laptop  |
| Aman  | Watch   |
| Shyam | NULL    |
| NULL  | TV      |


