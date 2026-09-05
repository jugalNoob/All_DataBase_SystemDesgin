$unset means remove/delete a field from a MongoDB document.

Simple example

Suppose you have:

{
  name: "Jugal",
  age: 26,
  country: "India"
}

Run:

db.manapis.updateOne(
  { name: "Jugal" },
  {
    $unset: { age: "" }
  }
)

Result:

{
  name: "Jugal",
  country: "India"
}

age is completely removed.

Important

The value inside $unset doesn't matter much:

$unset: { age: "" }

or

$unset: { age: 1 }

or

$unset: { age: true }

All mean:

Remove the age field.

Multiple fields
db.manapis.updateOne(
  { name: "Jugal" },
  {
    $unset: {
      age: "",
      country: ""
    }
  }
)

Removes both age and country.

$unset vs $set

Think:

$set   → create/change field
$unset → remove field

For example:

$set: {
  age: 30
}

means:

Make age = 30.

While:

$unset: {
  age: ""
}

means:

Delete age completely.

One important difference: $unset does not set the field to null.

$unset: { age: "" }

➡️ field disappears.

$set: { age: null }

➡️ field remains, but its value is null.