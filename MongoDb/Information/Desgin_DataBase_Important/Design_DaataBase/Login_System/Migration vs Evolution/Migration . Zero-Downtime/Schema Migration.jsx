
Later (Schema Migration)

If the company decides:

"Every user must have an email."

Then you run:

db.users.updateMany(
  { email: { $exists: false } },
  {
    $set: {
      email: null
    }
  }
)

db.users.updateMany(
  {},
  {
    $set: {
      email: null
    }
  }
)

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

This is Schema Migration.