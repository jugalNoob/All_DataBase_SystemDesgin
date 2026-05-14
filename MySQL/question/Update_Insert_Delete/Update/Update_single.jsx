✅ Correct way:
UPDATE users
SET age = 26
WHERE email = 'jugal@gmail.com'
RETURNING *;


👉 If email is UNIQUE → only one row updates
👉 Works like updateOne ✅