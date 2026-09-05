
Later (Schema Migration)

If the company decides:

"Every user must have an email."

Then you run:

1 . 

db.users.updateMany(
  { email: { $exists: false } },
  {
    $set: {
      email: null
    }
  }
)

2 . 
db.users.updateMany(
  {},
  {
    $set: {
      email: null
    }
  }
)

3  . 
db.users.updateMany(
  { email: { $exists: false } },
  {
    $set: {
      email: null
    }
  }
)


Now even the old user becomes:

{
  "name": "Jugal",
  "email": null
}

Now every document has the same schema.

This is Schema Migration. //how to improve this 