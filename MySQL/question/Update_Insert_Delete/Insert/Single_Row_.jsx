Good — this is an important detail 👇
Your code:
const res = await pool.query(
  `INSERT INTO users (name, email, age) 
   VALUES ($1, $2, $3) 
   RETURNING *`,
  [name, email, age]
);

return res.row[0];



🧠 Real Use Case (VERY IMPORTANT)
const res = await pool.query(
  `INSERT INTO users (name, email)
   VALUES ($1, $2)
   RETURNING id`,
  [name, email]
);

const userId = res.rows[0].id;


👉 You immediately get the new user ID
👉 Useful for:

Creating orders
Linking data (foreign key)
⚡ When to use RETURNING

Use it when you need:

Inserted ID
Full row
Updated data
🚀 Final Answer

👉 “RETURNING in PostgreSQL is used to get back the affected rows after INSERT, UPDATE, or DELETE operations.”





🧠 Answer
👉 This is a single row insert

🔍 Why?
1. You are inserting only one set of values:
VALUES ($1, $2, $3)

👉 Only one row is being inserted

2. What RETURNING * does


Returns the inserted row(s)


In your case → only one row comes back



3. Small mistake ⚠️
return res.row[0]

👉 Should be:
return res.rows[0]



rows = array of results


rows[0] = first row



🧠 What happens internally
After query:
res = {
  rows: [
    { id: 1, name: 'Jugal', email: '...', age: 25 }
  ]
}

👉 So:
res.rows[0]  // single row