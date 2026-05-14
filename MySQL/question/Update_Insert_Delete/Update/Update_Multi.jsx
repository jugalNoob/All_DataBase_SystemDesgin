🔥 2. Update MANY (like updateMany)
MongoDB:
updateMany({ age: { $lt: 20 } }, { $set: { status: "minor" } })

PostgreSQL:
UPDATE users
SET status = 'minor'
WHERE age < 20
RETURNING *;


👉 All matching rows updated ✅

🧠 Important Rule