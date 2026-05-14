🔥 Advanced (Force Only One Row)

If you REALLY want only one:

UPDATE users
SET age = 26
WHERE id = (
  SELECT id FROM users
  WHERE age > 20
  LIMIT 1
)
RETURNING *;

🔥 Node.js Example
const res = await pool.query(
  `UPDATE users
   SET age = $1
   WHERE email = $2
   RETURNING *`,
  [age, email]
);

// one row
return res.rows[0];

// multiple rows
return res.rows;

🧠 MongoDB vs PostgreSQL