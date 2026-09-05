2️⃣ LEFT JOIN

Returns:

all rows from LEFT table

matched rows from RIGHT table

If no match → NULL

SELECT users.name, orders.product

FROM users

LEFT JOIN orders

ON users.id = orders.user_id;

| name  | product |
| ----- | ------- |
| Ram   | Laptop  |
| Ram   | Mobile  |
| Aman  | Watch   |
| Shyam | NULL    |




Meaning
LEFT JOIN

👉 “Keep all left table data”

ASCII Diagram
ALL users + matched orders

