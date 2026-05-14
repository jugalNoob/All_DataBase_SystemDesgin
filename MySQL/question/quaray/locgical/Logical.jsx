SELECT * FROM users

WHERE (age BETWEEN 20 AND 30)

  AND email LIKE '%@gmail.com'

  AND NOT name = 'Admin';


  

Good — now you’re asking about logical operators in PostgreSQL 🔥
These are used to combine conditions in WHERE (just like MongoDB $and, $or).

🧠 Main Logical Operators in PostgreSQL

Operator	Meaning	MongoDB Equivalent


AND	All conditions true	$and

OR	Any condition true	$or

NOT	Reverse condition	$not


🔥 1. AND (Most Important)


SELECT * FROM users

WHERE age > 20

  AND name = 'Jugal';


👉 Both must be true

👉 age > 20 AND name = Jugal

🧠 MongoDB:
find({
  age: { $gt: 20 },
  name: "Jugal"
})

🔥 2. OR
SELECT * FROM users
WHERE age < 18
   OR age > 60;


👉 Either condition can match

🧠 MongoDB:
find({
  $or: [
    { age: { $lt: 18 } },
    { age: { $gt: 60 } }
  ]
})

🔥 3. NOT
SELECT * FROM users
WHERE NOT age = 25;


👉 Opposite condition

Better version:
WHERE age != 25;

🔥 Combine Operators (IMPORTANT 🔥)
SELECT * FROM users
WHERE age > 20
  AND (name = 'Jugal' OR name = 'Aman');


👉 Use brackets () for control

🧠 MongoDB:
find({
  age: { $gt: 20 },
  $or: [
    { name: "Jugal" },
    { name: "Aman" }
  ]
})

⚠️ Precedence Rule (VERY IMPORTANT)

👉 SQL runs:

NOT
AND
OR
Example:
WHERE age > 20 AND name = 'Jugal' OR age < 10


👉 Actually means:

(age > 20 AND name = 'Jugal') OR age < 10

🔥 Real-world Example
SELECT * FROM users
WHERE (age BETWEEN 20 AND 30)
  AND email LIKE '%@gmail.com'
  AND NOT name = 'Admin';

🚀 Final Answer

👉 “Logical operators in PostgreSQL (AND, OR, NOT) are used to combine conditions in queries, similar to MongoDB’s $and, $or, and $not.”

⚡ Pro Tip

👉 Always use () when mixing AND + OR
👉 Avoid logic bugs (very common in interviews)