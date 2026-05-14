Joins are used to combine data from multiple tables.

Example:

You have:

users table

| id | name  |
| -- | ----- |
| 1  | Ram   |
| 2  | Aman  |
| 3  | Shyam |


orders table

| id | user_id | product |
| -- | ------- | ------- |
| 1  | 1       | Laptop  |
| 2  | 1       | Mobile  |
| 3  | 2       | Watch   |


Why JOIN is Used

Suppose you want:

👉 “Which user bought which product?”

Data is in 2 tables:

users
orders

So we connect tables using JOIN.