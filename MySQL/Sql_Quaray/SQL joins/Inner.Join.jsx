1️⃣ INNER JOIN

Returns only matching rows from both tables.

SELECT users.name, orders.product

FROM users

INNER JOIN orders

ON users.id = orders.user_id;

Result

| name | product |
| ---- | ------- |
| Ram  | Laptop  |
| Ram  | Mobile  |
| Aman | Watch   |



Notice:

❌ Shyam not shown
Because Shyam has no order.

Meaning
INNER JOIN

👉 “Give only matched data”


ASCII Diagram
users ∩ orders

Only intersection.

