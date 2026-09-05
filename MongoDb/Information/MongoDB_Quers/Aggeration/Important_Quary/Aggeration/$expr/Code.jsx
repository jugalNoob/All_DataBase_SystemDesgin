3. What is $expr ?

Another favorite interview topic.

Normal Query


db.users.find({
  age: {
    $gt: 18
  }
})

Compare field with value.

Problem

Suppose document:

{
  name: "Jugal",
  age: 25,
  minAge: 18
}

Need:

age > minAge

Field vs Field comparison.

Normal query cannot do this.

Solution


db.users.find({

  
  $expr: {
    $gt: ["$age", "$minAge"]
  }
})




Meaning
Compare one field with another field
Example 2
{
  name: "A",
  price: 100,
  cost: 50
}

{
  name: "B",
  price: 40,
  cost: 60
}

Find profitable products:

db.products.find({


  $expr: {

    $gt: ["$price", "$cost"]


  }
  
})

Returns:

{
  name:"A",
  price:100,
  cost:50
}
SQL Equivalent

MongoDB:

$expr: {
  $gt:["$price","$cost"]
}

SQL:

WHERE price > cost
Easy Memory Trick
$$ROOT
$$ROOT
   ↓
Whole Current Document

Example:

$push: "$$ROOT"

means:

Store complete document
$expr
$expr
   ↓
Field vs Field Comparison

Example:

$expr:{
  $gt:["$age","$minAge"]
}

means:

age > minAge