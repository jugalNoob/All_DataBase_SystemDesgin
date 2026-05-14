🧠 What is RETURNING in PostgreSQL?
RETURNING *


👉 Meaning:
After inserting/updating/deleting, give me back the data


🔥 Simple Understanding

Normally:

INSERT INTO users (name) VALUES ('Jugal');


👉 You insert data

❌ But you don’t get anything back





With RETURNING:

INSERT INTO users (name) 
VALUES ('Jugal') 
RETURNING *;


👉 You insert data
✅ AND get the inserted row

🧠 What does * mean?
RETURNING *


👉 Return all columns

Example result:

{
  id: 1,
  name: "Jugal",
  email: "...",
  age: 25
}

🔹 You can return specific fields
RETURNING id;


👉 Only returns:

{ id: 1 }

⚠️ Your Question: RETURNING _id ?

👉 ❌ Wrong in PostgreSQL

Why?

PostgreSQL uses: id
MongoDB uses: _id
🔥 MongoDB vs PostgreSQL