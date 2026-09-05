Basic Syntax
{
  $replaceRoot: {
    newRoot: <document>
  }
}

newRoot becomes the new document.

Example 1: Replace Root with Nested Object

Input:

{
  _id: 1,
  name: "Jugal",
  address: {
    city: "Delhi",
    country: "India"
  }
}

Query:

db.users.aggregate([
{
  $replaceRoot: {
    newRoot: "$address"
  }
}
])

Output:

{
  city: "Delhi",
  country: "India"
}

Notice:

_id removed
name removed
address removed

Only address becomes root
Why Use It?

Suppose you only need:

{
  city: "Delhi",
  country: "India"
}

instead of:

{
  _id: 1,
  name: "Jugal",
  address: {
    city: "Delhi",
    country: "India"
  }
}

$replaceRoot flattens the structure.

Example 2: After $lookup

Users:

{
  _id: 1,
  name: "Jugal"
}

Orders:

{
  userId: 1,
  product: "Laptop"
}

After $lookup:

{
  _id: 1,
  name: "Jugal",
  orders: [
    {
      userId: 1,
      product: "Laptop"
    }
  ]
}

Usually we do:

[
  {
    $lookup: {...}
  },
  {
    $unwind: "$orders"
  }
]

Result:

{
  _id: 1,
  name: "Jugal",
  orders: {
    userId: 1,
    product: "Laptop"
  }
}

Now use:

{
  $replaceRoot: {
    newRoot: "$orders"
  }
}

Output:

{
  userId: 1,
  product: "Laptop"
}

The order document becomes the main document.

Example 3: Merge Fields

Input:

{
  _id: 1,
  name: "Jugal",
  profile: {
    city: "Delhi",
    age: 25
  }
}

Query:

{
  $replaceRoot: {
    newRoot: {
      $mergeObjects: [
        "$profile",
        {
          userName: "$name"
        }
      ]
    }
  }
}

Output:

{
  city: "Delhi",
  age: 25,
  userName: "Jugal"
}

This is very common in production pipelines.

$replaceRoot vs $project
$project
{
  $project: {
    city: "$address.city",
    country: "$address.country"
  }
}

Output:

{
  city: "Delhi",
  country: "India"
}

You manually select fields.

$replaceRoot
{
  $replaceRoot: {
    newRoot: "$address"
  }
}

Output:

{
  city: "Delhi",
  country: "India"
}

You replace the whole document with another document.