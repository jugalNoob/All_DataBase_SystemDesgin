Good — UPSERT is a must-know (used everywhere in real systems) 🔥

🧠 What is UPSERT?
👉 UPSERT = INSERT + UPDATE
👉 Meaning:


If data does NOT exist → INSERT


If data already exists → UPDATE



🔥 PostgreSQL Syntax (IMPORTANT)

INSERT INTO users (name, email, age)

VALUES ('Jugal', 'jugal@gmail.com', 25)
ON CONFLICT (email)
DO UPDATE SET
  name = EXCLUDED.name,
  age = EXCLUDED.age
RETURNING *;


🧠 Break it down
✅ ON CONFLICT (email)
👉 Check conflict on email column
👉 (email must be UNIQUE)

✅ DO UPDATE
👉 If duplicate found → update existing row

✅ EXCLUDED
👉 Refers to new incoming data
Example:
name = EXCLUDED.name

👉 Use new value instead of old

🔥 How it works (step by step)
Case 1: New user
email = new@gmail.com

👉 No conflict
👉 INSERT happens ✅

Case 2: Existing user
email = jugal@gmail.com

👉 Already exists
👉 UPDATE happens ✅

🧠 Real Example Output
res.rows[0] = {
  id: 1,
  name: "Jugal Updated",
  email: "jugal@gmail.com",
  age: 26
}


🔥 Node.js Example
const res = await pool.query(
  `INSERT INTO users (name, email, age)
   VALUES ($1, $2, $3)
   ON CONFLICT (email)
   DO UPDATE SET
     name = EXCLUDED.name,
     age = EXCLUDED.age
   RETURNING *`,
  [name, email, age]
);

return res.rows[0];


⚠️ Important Rule
👉 Column in ON CONFLICT must be:


UNIQUE
or


PRIMARY KEY



🧠 MongoDB Equivalent
updateOne(
  { email: "jugal@gmail.com" },
  { $set: { name: "Jugal", age: 25 } },
  { upsert: true }
);


⚡ Real-world Use Cases


User signup (avoid duplicate emails)


Update profile if exists


Save API data (idempotent writes)


Caching systems



🚀 Interview Line
👉 “UPSERT in PostgreSQL is implemented using INSERT ... ON CONFLICT DO UPDATE, allowing insert or update in a single query.”
