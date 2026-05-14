3️⃣ RIGHT JOIN

Opposite of LEFT JOIN.

Returns:

all rows from RIGHT table

matched rows from LEFT table

SELECT users.name, orders.product
FROM users

RIGHT JOIN orders

ON users.id = orders.user_id;

Result

| name | product |
| ---- | ------- |
| Ram  | Laptop  |
| Ram  | Mobile  |
| Aman | Watch   |


If order exists without user → user columns become NULL.

Meaning
RIGHT JOIN

👉 “Keep all right table data”


