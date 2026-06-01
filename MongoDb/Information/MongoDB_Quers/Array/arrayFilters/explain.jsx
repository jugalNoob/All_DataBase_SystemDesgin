arrayFilters is an advanced MongoDB feature used with update operations to update specific elements inside an array.

Problem Without arrayFilters

Suppose you have:

{
  _id: 1,
  name: "Jugal",
  subjects: [
    { name: "Math", marks: 70 },
    { name: "English", marks: 80 },
    { name: "Science", marks: 60 }
  ]
}

You want to increase only Science marks to 90.

Without arrayFilters, MongoDB doesn't know which array element to update.

Solution: arrayFilters
db.students.updateOne(
  { _id: 1 },
  {
    $set: {
      "subjects.$[sub].marks": 90
    }
  },
  {
    arrayFilters: [
      { "sub.name": "Science" }
    ]
  }
)
Result
{
  _id: 1,
  name: "Jugal",
  subjects: [
    { name: "Math", marks: 70 },
    { name: "English", marks: 80 },
    { name: "Science", marks: 90 }
  ]
}
How It Works
"subjects.$[sub].marks"
subjects → array field
$[sub] → placeholder variable
sub → defined in arrayFilters
arrayFilters: [
  { "sub.name": "Science" }
]

Meaning:

Find array elements where
name = "Science"
and update only those elements.
Example 2: Update Multiple Elements

Document:

{
  name: "Jugal",
  scores: [30, 50, 70, 90]
}

Increase all scores less than 60:

db.students.updateOne(
  {},
  {
    $set: {
      "scores.$[score]": 60
    }
  },
  {
    arrayFilters: [
      { score: { $lt: 60 } }
    ]
  }
)

Result:

{
  name: "Jugal",
  scores: [60, 60, 70, 90]
}
Example 3: E-commerce Order
{
  _id: 1,
  items: [
    { product: "Laptop", status: "pending" },
    { product: "Mouse", status: "pending" },
    { product: "Keyboard", status: "shipped" }
  ]
}

Update only pending items:

db.orders.updateOne(
  { _id: 1 },
  {
    $set: {
      "items.$[item].status": "packed"
    }
  },
  {
    arrayFilters: [
      { "item.status": "pending" }
    ]
  }
)

Result:

{
  items: [
    { product: "Laptop", status: "packed" },
    { product: "Mouse", status: "packed" },
    { product: "Keyboard", status: "shipped" }
  ]
}



Difference Between $, $[], and $[identifier]

Interview Definition

arrayFilters allows you to update only those array elements that match specific conditions during an update operation.

$        → First matching element
$[]      → All elements
$[id]    → Filtered elements using arrayFilters

This is considered an intermediate-to-advanced MongoDB update feature and is commonly used when working with arrays of objects.