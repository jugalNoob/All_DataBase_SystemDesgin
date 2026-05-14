SELECT * FROM users
WHERE (age BETWEEN 20 AND 30)
  AND email LIKE '%@gmail.com'
  AND NOT name = 'Admin';




✅ PostgreSQL Equivalent
SELECT * FROM users
WHERE age > 20
  AND age < 30
  AND name != 'Jugal';



  PostgreSQL:
-- MIN
SELECT MIN(age) FROM users;

-- MAX
SELECT MAX(age) FROM users;





🔥 Range Query (Most Common 🔥)
SELECT * FROM users
WHERE age BETWEEN 20 AND 30;


👉 Same as:

{ age: { $gte: 20, $lte: 30 } }






🔥 IN / NOT IN
SELECT * FROM users
WHERE age IN (20, 25, 30);


👉 MongoDB:

{ age: { $in: [20, 25, 30] } }

🔥 LIKE (search text)
SELECT * FROM users
WHERE name ILIKE '%jug%';


👉 MongoDB:

{ name: /jug/i }

🔥 Full Combined Query (LIKE MongoDB 🔥)
MongoDB:
db.users.find({
  age: { $gt: 20, $lt: 30 },
  name: { $ne: "Jugal" },
  email: { $in: ["a@gmail.com", "b@gmail.com"] }
})

PostgreSQL:
SELECT * FROM users


WHERE age > 20
  AND age < 30
  AND name != 'Jugal'
  AND email IN ('a@gmail.com', 'b@gmail.com');


🧠 Dynamic Query (Like MongoDB object 🔥)
SELECT * FROM users
WHERE ($1 IS NULL OR age >= $1)
  AND ($2 IS NULL OR age <= $2)
  AND ($3 IS NULL OR name = $3);


👉 Flexible filters (like MongoDB)

🚀 Final Answer

👉 “In PostgreSQL, MongoDB operators like $gt, $lt, $eq are replaced with standard SQL operators like >, <, =, and combined using AND/OR in the WHERE clause.”