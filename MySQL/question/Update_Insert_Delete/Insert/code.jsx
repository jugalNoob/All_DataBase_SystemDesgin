  try {
    const res = await pool.query(
      `INSERT INTO users (name, email, age) 
       VALUES ($1, $2, $3) 
       RETURNING *`,
      [name, email, age]
      
    );

    return res.row[0]



    🧠 4. Insert with RETURNING (VERY IMPORTANT 🔥)
INSERT INTO users (name, email)
VALUES ('Jugal', 'jugal@gmail.com')
RETURNING id;


👉 Returns inserted data (like MongoDB _id)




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