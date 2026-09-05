1. $$ROOT

$$ROOT means:

The complete document currently being processed.

Example:

db.users.aggregate([
  {
    $project: {
      name: 1,
      completeUser: "$$ROOT"
    }
  }
])

Input:

{
  _id: 1,
  name: "Jugal",
  age: 26,
  email: "jugal@gmail.com"
}

Output:

{
  _id: 1,
  name: "Jugal",
  completeUser: {
    _id: 1,
    name: "Jugal",
    age: 26,
    email: "jugal@gmail.com"
  }
}

So:

"completeUser": "$$ROOT"

means put the entire current document inside completeUser.