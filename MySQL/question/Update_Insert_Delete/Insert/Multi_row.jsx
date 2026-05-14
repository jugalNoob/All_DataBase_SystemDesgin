🔥 If it was MULTI ROW insert
INSERT INTO users (name, email, age)
VALUES 
  ($1, $2, $3),
  ($4, $5, $6)
RETURNING *;


👉 Then:

res.rows = [
  { id: 1, ... },
  { id: 2, ... }
]


👉 You would use:

return res.rows   // multiple rows