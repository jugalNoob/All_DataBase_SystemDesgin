If you already know that $unwind converts one document with an array into multiple documents, let's go deeper into all fields.

Basic $unwind

Data:

{
  _id: 1,
  name: "Jugal",
  skills: ["Node", "MongoDB", "Kafka"]
}

Query:

{
  $unwind: "$skills"
}

Output:

{
  _id: 1,
  name: "Jugal",
  skills: "Node"
}

{
  _id: 1,
  name: "Jugal",
  skills: "MongoDB"
}

{
  _id: 1,
  name: "Jugal",
  skills: "Kafka"
}

One document → Three documents.

Full Syntax
{
  $unwind: {
    path: "$skills",
    includeArrayIndex: "index",
    preserveNullAndEmptyArrays: true
  }
}

There are mainly 3 fields to know.

1. path

Mandatory field.

{
  $unwind: {
    path: "$skills"
  }
}

Tells MongoDB:

Which array should be exploded?

Example:

{
  name: "Jugal",
  skills: ["Node", "Kafka"]
}

path: "$skills"

Output:

{ name:"Jugal", skills:"Node" }
{ name:"Jugal", skills:"Kafka" }
2. includeArrayIndex

Stores the array position.

Data:

{
  name: "Jugal",
  skills: ["Node", "MongoDB", "Kafka"]
}

Query:

{
  $unwind: {
    path: "$skills",
    includeArrayIndex: "position"
  }
}

Output:

{
  name:"Jugal",
  skills:"Node",
  position:0
}

{
  name:"Jugal",
  skills:"MongoDB",
  position:1
}

{
  name:"Jugal",
  skills:"Kafka",
  position:2
}
Real Use Case

Shopping cart:

{
  user:"A",
  products:["Laptop","Mouse","Keyboard"]
}

Need order numbers:

Product 1
Product 2
Product 3

Use:

includeArrayIndex
3. preserveNullAndEmptyArrays

Very important in interviews.

Default:

false
Example 1

Data:

{
  name:"Jugal",
  skills:[]
}

Query:

{
  $unwind:{
    path:"$skills"
  }
}

Output:

No document returned

MongoDB removes it.

Example 2
{
  $unwind:{
    path:"$skills",
    preserveNullAndEmptyArrays:true
  }
}

Output:

{
  name:"Jugal",
  skills:null
}

Document survives.

Null Example

Input:

{
  name:"Jugal",
  skills:null
}

Without:

preserveNullAndEmptyArrays:true

Result:

Document dropped

With:

preserveNullAndEmptyArrays:true

Result:

{
  name:"Jugal",
  skills:null
}
Most Common Real-World Pattern

Orders Collection:

{
  orderId:1,
  products:[
    {name:"Laptop", price:50000},
    {name:"Mouse", price:1000}
  ]
}

Unwind:

{
  $unwind:"$products"
}

Output:

{
  orderId:1,
  products:{
    name:"Laptop",
    price:50000
  }
}

{
  orderId:1,
  products:{
    name:"Mouse",
    price:1000
  }
}

Now you can:

$group
$match
$sort
$lookup

on each product individually.

$unwind + $group

Very common interview question.

Data:

{
  user:"A",
  skills:["Node","MongoDB"]
}

{
  user:"B",
  skills:["Node","Kafka"]
}

Query:

[
  {
    $unwind:"$skills"
  },
  {
    $group:{
      _id:"$skills",
      count:{ $sum:1 }
    }
  }
]

Output:

[
  { _id:"Node", count:2 },
  { _id:"MongoDB", count:1 },
  { _id:"Kafka", count:1 }
]
Interview Answer

What is $unwind?

$unwind deconstructs an array field and creates a separate document for each array element. It supports path to specify the array, includeArrayIndex to store the element position, and preserveNullAndEmptyArrays to keep documents that have null or empty arrays. It is commonly used before $group, $match, $lookup, and analytics pipelines.