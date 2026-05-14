PostgreSQL:
DELETE FROM users
WHERE email = 'jugal@gmail.com'
RETURNING *;


👉 If email is UNIQUE
→ only one row deleted ✅