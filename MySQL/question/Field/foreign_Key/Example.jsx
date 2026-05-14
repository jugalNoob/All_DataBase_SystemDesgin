Good — FOREIGN KEY is one of the most important concepts in SQL 🔥
I’ll explain it in a very simple + real-world way.

🧠 What is FOREIGN KEY?

👉 A foreign key is a column that points to another table’s primary key


👉 It creates a relationship between tables

🔥 Simple Definition

👉
“A foreign key ensures that a value in one table must exist in another table.”

🧠 Real-Life Example
👤 Users Table
users


| id | name  |
| -- | ----- |
| 1  | Jugal |
| 2  | Aman  |



🛒 Orders Table
orders

id


| id | user_id | product |
| -- | ------- | ------- |
| 1  | 1       | Phone   |
| 2  | 2       | Laptop  |

👉 user_id → FOREIGN KEY

👉 It refers to users.id

🔥 Create FOREIGN KEY
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER,
  product TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

🧠 What it enforces
✅ Valid insert
INSERT INTO orders (user_id, product)
VALUES (1, 'Phone');


✔ Works (user exists)

❌ Invalid insert
INSERT INTO orders (user_id, product)
VALUES (99, 'Phone');


❌ Error → user doesn’t exist

🔥 Why FOREIGN KEY is IMPORTANT

👉 Prevents invalid data

Without it ❌:

Orders can exist without users 😬

With it ✅:

Data stays consistent
🧠 ON DELETE behavior (VERY IMPORTANT 🔥)
1. CASCADE
FOREIGN KEY (user_id)
REFERENCES users(id)
ON DELETE CASCADE


👉 If user is deleted → orders also deleted

2. SET NULL
ON DELETE SET NULL


👉 If user deleted → user_id = NULL

3. RESTRICT (default)
ON DELETE RESTRICT


👉 Cannot delete user if orders exist ❌

🔥 Example
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  product TEXT
);

🧠 UPDATE behavior
ON UPDATE CASCADE


👉 If user.id changes → updates in orders

🔥 Real-world Systems
Instagram:
user → posts → comments
Amazon:
user → orders → payments

👉 All use foreign keys

⚠️ MongoDB vs SQL

| MongoDB            | PostgreSQL           |
| ------------------ | -------------------- |
| No strict relation | Strict relation      |
| Manual reference   | FOREIGN KEY enforced |
