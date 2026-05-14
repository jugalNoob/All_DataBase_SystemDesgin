Good — now you’re asking the exact MongoDB → SQL mapping for UPDATE operators 🔥
This is where many people get confused, so let’s make it very clear.

🧠 Key Idea
👉 MongoDB has operators like:


$set


$inc


$mul


$min


$max


👉 PostgreSQL does same things using expressions in SET

🔥 1. $set → Direct assignment
MongoDB:
updateOne({ id: 1 }, { $set: { age: 25 } })

PostgreSQL:
UPDATE users
SET age = 25
WHERE id = 1;


🔥 2. $inc → Increment
MongoDB:
{ $inc: { age: 1 } }

PostgreSQL:
UPDATE users
SET age = age + 1
WHERE id = 1;


🔥 3. $mul → Multiply
MongoDB:
{ $mul: { salary: 2 } }

PostgreSQL:
UPDATE users
SET salary = salary * 2
WHERE id = 1;


🔥 4. $min → Set only if smaller
MongoDB:
{ $min: { age: 20 } }

👉 Update only if current value > 20

PostgreSQL:
UPDATE users
SET age = LEAST(age, 20)
WHERE id = 1;

👉 LEAST() picks smaller value

🔥 5. $max → Set only if larger
MongoDB:
{ $max: { age: 30 } }


PostgreSQL:
UPDATE users
SET age = GREATEST(age, 30)
WHERE id = 1;

👉 GREATEST() picks larger value

🔥 6. Multiple Updates Together
MongoDB:
{
  $set: { name: "Jugal" },
  $inc: { age: 1 }
}


PostgreSQL:
UPDATE users
SET name = 'Jugal',
    age = age + 1
WHERE id = 1;


🧠 Summary Table

🔥 Advanced Example (Real-world)

UPDATE users

SET age = age + 1,

    salary = salary * 2,

    score = GREATEST(score, 100)

WHERE id = 1

RETURNING *;
