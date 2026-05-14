🔥 2. Delete MANY (like deleteMany)
MongoDB:
deleteMany({ age: { $lt: 18 } })

PostgreSQL:
DELETE FROM users
WHERE age < 18
RETURNING *;


👉 All matching rows deleted ✅

⚠️ 3. Delete ALL (Danger 🚨)
DELETE FROM users;


👉 Deletes ALL rows
👉 Table remains, but empty

🔥 4. Fast Delete (TRUNCATE)
TRUNCATE TABLE users;


👉 Much faster ⚡
👉 No WHERE → removes everything
👉 Resets IDs (important)

🧠 RETURNING (Important 🔥)
DELETE FROM users
WHERE id = 1
RETURNING *;


👉 Returns deleted row(s)
👉 Useful for logs / debugging

🔥 Node.js Example
const res = await pool.query(
  `DELETE FROM users
   WHERE email = $1
   RETURNING *`,
  [email]
);

// single delete
return res.rows[0];

// multiple delete
return res.rows;

🧠 MongoDB vs PostgreSQL
MongoDB	Postgr