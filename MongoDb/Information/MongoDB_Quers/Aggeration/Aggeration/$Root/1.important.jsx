2. What is $$ROOT ?

One of the most asked aggregation questions.
.users.aggregate([
  {
    $group: {
      _id: "$age",
      users: {
        $push: "$$ROOT"
      }
    }
  }
])
Example Data
{
  _id: 1,
  name: "Jugal",
  age: 25
}
Meaning
$$ROOT

means:

Current complete document
Example
db
Data
{ name: "John", age: 25 }
{ name: "Mike", age: 25 }

Result:

{
  _id: 25,
  users: [
    { name: "John", age: 25 },
    { name: "Mike", age: 25 }
  ]
}
Why use $$ROOT?

Without $$ROOT:

$push: "$name"

Result:

users: ["John","Mike"]

With $$ROOT:

$push: "$$ROOT"

Result:

users: [
  { name:"John", age:25 },
  { name:"Mike", age:25 }
]

Entire document is preserved.

Real Interview Question
Latest Order Per User
db.orders.aggregate([
  {
    $sort: {
      createdAt: -1
    }
  },
  {
    $group: {
      _id: "$userId",
      latestOrder: {
        $first: "$$ROOT"
      }
    }
  }
])
Why $$ROOT?
Return entire latest order document

instead of:

Only amount
Only date
Only orderId