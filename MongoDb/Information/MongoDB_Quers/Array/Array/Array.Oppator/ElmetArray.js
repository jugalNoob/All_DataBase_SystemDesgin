$arrayElemAt is used to get one specific element from an array using its index (position).

Think:

Array = [A, B, C, D]

Index:
0  1  2  3
Example

Data:

{
  name: "Jugal",
  skills: ["Node", "MongoDB", "Kafka", "Redis"]
}

Query:


db.manapis.aggregate([{$project:{
   jugal:{ $arrayElemAt:
    ['$hobbies' , 1]  } } }])



db.manapis.aggregate([
{
  $project:{
    thirdSkill:{
      $arrayElemAt:["$hobbies", 2]
    }
  }
}
])

Output:

{
  thirdSkill: "Kafka"
}

Because:

skills = ["Node","MongoDB","Kafka","Redis"]


db.manapis.aggregate([
{
  $project:{
    thirdSkill:{
      $arrayElemAt:["$hobbies", 0]
    }
  }
}
])



Index:
0 -> Node
1 -> MongoDB
2 -> Kafka
3 -> Redis
First Element
{
  $arrayElemAt:["$skills", 0]
}

Output:

Node
Second Element
{
  $arrayElemAt:["$skills", 1]
}

Output:

MongoDB


Last Element (Very Useful)

MongoDB supports negative indexes.

{
  $arrayElemAt:["$skills", -1]
}

Output:

Redis

Because:

-1 -> Last Element
-2 -> Second Last
-3 -> Third Last
Real Production Example

Order document:

{
  orderId:1,
  products:[
    {
      name:"Laptop"
    },
    {
      name:"Mouse"
    },
    {
      name:"Keyboard"
    }
  ]
}

Get first product:

{
  $project:{
    firstProduct:{
      $arrayElemAt:["$products",0]
    }
  }
}

Output:

{
  name:"Laptop"
}
Get Latest Comment

Data:

{
  comments:[
    "Good",
    "Very Good",
    "Excellent"
  ]
}

Latest comment:

{
  $arrayElemAt:["$comments",-1]
}

Output:

Excellent

Very common in social media systems.

Compare With $first and $last
$arrayElemAt
{
  $arrayElemAt:["$skills",2]
}

Can get:

Any position
0
1
2
3
...
$first
{
  $first:"$skills"
}

Only:

First element
$last
{
  $last:"$skills"
}

Only:

Last element
Easy Memory Trick
$arrayElemAt

Array Element At Position

Example:

["Node","MongoDB","Kafka"]

0 -> Node
1 -> MongoDB
2 -> Kafka

Query:

{
  $arrayElemAt:["$skills",2]
}

Result:

Kafka
Interview Answer

$arrayElemAt returns the element at a specified
 index from an array. Indexes start at 0, 
 and negative indexes can be used to access 
 elements from the end of the array. 
 It is commonly used to get the first item,
  last item, latest comment, first order, 
  or a specific array 
element during aggregation.