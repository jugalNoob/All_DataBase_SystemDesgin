$unionWith is like SQL UNION.

It combines documents from two collections into one result.

Example
students collection

{
  name: "Karan",
  age: 19
}

{
  name: "Rahul",
  age: 20
}


teachers collection
{
  name: "Amit Sir",
  age: 35
}

{
  name: "Neha Ma'am",
  age: 30
}
Query
db.students.aggregate([
  {
    $unionWith: "teachers"
  }
])


Output
[
  { name: "Karan", age: 19 },
  { name: "Rahul", age: 20 },
  { name: "Amit Sir", age: 35 },
  { name: "Neha Ma'am", age: 30 }
]

MongoDB returns documents from both collections together.

With Pipeline

You can filter the second collection:

db.students.aggregate([
  {
    $unionWith: {
      coll: "teachers",
      pipeline: [
        {
          $match: { age: { $gt: 32 } }
        }
      ]
    }
  }
])

Output:

[
  { name: "Karan", age: 19 },
  { name: "Rahul", age: 20 },
  { name: "Amit Sir", age: 35 }
]
Difference Between $lookup and $unionWith
$lookup

Joins related documents.

users + orders

Output:

{
  name: "Karan",
  orders: [...]
}

Think SQL:

JOIN
$unionWith

Combines rows from two collections.

students + teachers

Output:

[
  {...student},
  {...student},
  {...teacher},
  {...teacher}
]

Think SQL:

UNION ALL
Real-world Example

Suppose you have:

currentEmployees
exEmployees

Get all employees:

db.currentEmployees.aggregate([
  {
    $unionWith: "exEmployees"
  }
])
Interview Answer

$unionWith combines documents from multiple collections into a single aggregation result. It is similar to SQL UNION ALL and is useful when collections have similar structures and need to be queried together.

Easy Memory Trick


$lookup = Join collections.
$unionWith = Combine collections.