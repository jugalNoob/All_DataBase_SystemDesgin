$filter is used to filter elements inside an array.

Think of it like JavaScript:

hobbies.filter(h => h === "coding")

MongoDB equivalent:

{
  $filter: {
    input: "$hobbies",
    as: "h",
    cond: {
      $eq: ["$$h", "coding"]
    }
  }
}
Sample Data
{
  name: "Jugal",
  hobbies: [
    "coding",
    "cricket",
    "reading",
    "coding"
  ]
}
Field-by-Field Explanation
{
  $filter: {
    input: "$hobbies",
    as: "h",
    cond: {
      $eq: ["$$h", "coding"]
    }
  }
}


db.manapis.aggregate([{$project:{filteres:{ $filter:{input:'$hobbies' , as:'jj' ,cond:{$eq:['$$jj' , 'coding']}} }}}])




1. input
input: "$hobbies"

Means:

Which array should MongoDB filter?

MongoDB reads:

[
  "coding",
  "cricket",
  "reading",
  "coding"
]
2. as
as: "h"

Means:

Give each array element a temporary variable name.

Here:

coding  -> h
cricket -> h
reading -> h
coding  -> h

You can choose any name:

as: "item"

or

as: "skill"

or

as: "x"
3. $$h
$$h

Means:

Current element being processed

Iteration:

$$h = "coding"
$$h = "cricket"
$$h = "reading"
$$h = "coding"

The double dollar ($$) is required because h is a variable.

4. cond
cond: {
  $eq: ["$$h", "coding"]
}

Means:

Keep only elements where:
current element == "coding"

Check each value:

coding  == coding  ✅
cricket == coding  ❌
reading == coding  ❌
coding  == coding  ✅
Result

Output:

[
  "coding",
  "coding"
]

Only matching elements remain.

JavaScript Comparison

MongoDB:

{
  $filter:{
    input:"$hobbies",
    as:"h",
    cond:{
      $eq:["$$h","coding"]
    }
  }
}

JavaScript:

hobbies.filter(h => h === "coding")

Same idea.

Another Example

Data:

{
  marks:[40,70,90,30,85]
}

Query:

{
  $filter:{
    input:"$marks",
    as:"mark",
    cond:{
      $gte:["$$mark",50]
    }
  }
}

Process:

40 >= 50 ❌
70 >= 50 ✅
90 >= 50 ✅
30 >= 50 ❌
85 >= 50 ✅

Output:

[70,90,85]
Real Production Example

Products:

{
  products:[
    {name:"Laptop", stock:5},
    {name:"Mouse", stock:0},
    {name:"Keyboard", stock:10}
  ]
}

Show only available products:

{
  $filter:{
    input:"$products",
    as:"p",
    cond:{
      $gt:["$$p.stock",0]
    }
  }
}

Output:

[
  {name:"Laptop", stock:5},
  {name:"Keyboard", stock:10}
]
Easy Memory Trick
input = Which array?

as = Variable name

$$h = Current element

cond = Filtering condition

Example:

{
  $filter:{
    input:"$hobbies",
    as:"h",
    cond:{
      $eq:["$$h","coding"]
    }
  }
}

Read it as:

"Go through the hobbies array, call each element h, and keep only the elements where h equals 'coding'."

That's the easiest way to remember $filter.