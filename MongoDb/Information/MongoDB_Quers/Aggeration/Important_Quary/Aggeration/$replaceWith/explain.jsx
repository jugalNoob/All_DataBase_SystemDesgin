db.registers.aggregate([
  {
    $replaceWith: {
      name: "$name"
    }
  }
])




$replaceWith means:

Replace the current document with another document.

Think of it as:

Old Document  →  New Document
Example 1

Document:

{
  name: "Karan",
  age: 19,
  country: "India"
}

Aggregation:

db.registers.aggregate([
  {
    $replaceWith: {
      name: "$name"
    }
  }
])

Output:

{
  name: "Karan"
}

The original document is replaced by the new document.

Example 2 (Most Common)

Data:

{
  name: "Karan",
  address: {
    city: "Delhi",
    state: "Delhi"
  }
}

Query:

db.registers.aggregate([
  {
    $replaceWith: "$address"
  }
])

Output:

{
  city: "Delhi",
  state: "Delhi"
}

MongoDB replaces the whole document with the address object.

Why Use It?

Suppose after a $lookup you get:

{
  _id: 1,
  name: "Karan",
  userInfo: {
    age: 19,
    city: "Delhi"
  }
}

You only want userInfo.

db.registers.aggregate([
  {
    $replaceWith: "$userInfo"
  }
])

Output:

{
  age: 19,
  city: "Delhi"
}
Compare with $project
$project

Select specific fields:

{
  $project: {
    name: 1
  }
}

Output:

{
  name: "Karan"
}
$replaceWith

Replace the entire document:

{
  $replaceWith: "$address"
}

Output:

{
  city: "Delhi",
  state: "Delhi"
}