Part 1 — Schema Evolution

Think about the application, not the database.

The application says

"I don't care if email exists."

Old document

{
  "name": "Jugal"
}

New document

{
  "name": "Rahul",
  "email": "rahul@gmail.com"
}

Node.js code

const user = await User.findById(id);

console.log(user.name);

console.log(user.email || "No email");

Output

Jugal

No email

and

Rahul

rahul@gmail.com

The application never crashes.

It adapts.

This adaptation is called

Schema Evolution

Notice something.

We never updated the old document.

The application simply understands both formats.