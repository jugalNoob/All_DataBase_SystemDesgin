If you mean RIGHT JOIN in SQL, it is the opposite of LEFT JOIN.

LEFT JOIN
FROM payments p
LEFT JOIN users u
ON p.user_id = u.id

👉 All rows from payments (left table) are kept.

RIGHT JOIN
FROM payments p
RIGHT JOIN users u
ON p.user_id = u.id

👉 All rows from users (right table) are kept.

Example:

payments

| user_id | amount |
| ------: | -----: |
|     101 |    500 |
|     102 |    700 |

users

|  id | name  |
| --: | ----- |
| 101 | Jugal |
| 102 | Rahul |
| 103 | Amit  |


With RIGHT JOIN:

| user_id | amount |  id | name  |
| ------: | -----: | --: | ----- |
|     101 |    500 | 101 | Jugal |
|     102 |    700 | 102 | Rahul |
|    NULL |   NULL | 103 | Amit  |


Amit stays because users is on the RIGHT.

Easy memory 🧠
LEFT JOIN
→ keep ALL from LEFT

RIGHT JOIN
→ keep ALL from RIGHT

Usually, you can rewrite a RIGHT JOIN as a LEFT JOIN by swapping the tables, which is why LEFT JOIN is more commonly used.