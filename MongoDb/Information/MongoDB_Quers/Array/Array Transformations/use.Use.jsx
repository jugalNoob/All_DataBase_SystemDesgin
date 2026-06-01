Real Company Example

Dynamic settings:

[
  { k: "theme", v: "dark" },
  { k: "language", v: "english" }
]

Convert to:

{
  theme: "dark",
  language: "english"
}
5. Object To Array

Convert object into array.

Data
{
  profile: {
    name: "Jugal",
    age: 25,
    city: "Delhi"
  }
}
Use $objectToArray
db.users.aggregate([
  {
    $project: {
      profileArray: {
        $objectToArray: "$profile"
      }
    }
  }
])

Output:

[
  { k: "name", v: "Jugal" },
  { k: "age", v: 25 },
  { k: "city", v: "Delhi" }
]
Why Convert Object To Array?

Suppose object fields are dynamic.

{
  sales: {
    Jan: 100,
    Feb: 200,
    Mar: 300
  }
}

Convert:

[
  { k: "Jan", v: 100 },
  { k: "Feb", v: 200 },
  { k: "Mar", v: 300 }
]

Now you can use:

$map
$filter
$reduce

on the values.

Real Company Example: Analytics

Data:

{
  monthlySales: {
    Jan: 100,
    Feb: 200,
    Mar: 300
  }
}

Convert:

$objectToArray

Then calculate:

$sum
$avg
$max

for reporting dashboards.