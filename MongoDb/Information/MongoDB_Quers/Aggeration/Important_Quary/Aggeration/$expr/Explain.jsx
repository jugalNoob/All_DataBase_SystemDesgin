No.

Your query:

db.manapis.find({
  $expr: {
    $gt: ["$price", "$age"]
  }
})

means:

price > age
Example
[
  { name: "A", price: 50, age: 50 },
  { name: "B", price: 60, age: 50 },
  { name: "C", price: 40, age: 50 }
]

Result:

[
  { name: "B", price: 60, age: 50 }
]

Because:

50 > 50 ❌
60 > 50 ✅
40 > 50 ❌
Find same price and age

Use $eq:

db.manapis.find({
  $expr: {
    $eq: ["$price", "$age"]
  }
})
Result
[
  { name: "A", price: 50, age: 50 }
]
Other comparisons

price > age

{
  $expr: {
    $gt: ["$price", "$age"]
  }
}

price < age

{
  $expr: {
    $lt: ["$price", "$age"]
  }
}

price >= age

{
  $expr: {
    $gte: ["$price", "$age"]
  }
}

price <= age

{
  $expr: {
    $lte: ["$price", "$age"]
  }
}

price != age

{
  $expr: {
    $ne: ["$price", "$age"]
  }
}
Interview point

$expr is used when you want to compare two fields from the same document:

$expr: {
  $eq: ["$field1", "$field2"]
}

Example:

db.manapis.find({
  $expr: {
    $eq: ["$price", "$age"]
  }
})

Finds documents where price and age have the same value.