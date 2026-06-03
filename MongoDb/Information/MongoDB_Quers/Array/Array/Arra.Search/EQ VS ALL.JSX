This is a very common confusion. $all 
and $eq look similar, but they behave
 very differently.

Sample Data
{


  name: "Jugal",
  skills: ["Node", "MongoDB", "Kafka"]


}

$eq = Exact Array Match

Query:

db.users.find({


  skills: {


    $eq: ["Node", "MongoDB", "Kafka"]


  }


})

Meaning:

The entire array must be exactly the same.


Matches:

["Node", "MongoDB", "Kafka"]

Does NOT match:

["Node", "MongoDB"]               // missing Kafka

["Kafka", "Node", "MongoDB"]      // different order

["Node", "MongoDB", "Kafka", "Redis"] // extra value

Think:

$eq = Full array equality

$all = Contains All Values

Query:

db.users.find({
  skills: {
    $all: ["Node", "Kafka"]
  }
})

Meaning:

Array must contain Node AND Kafka somewhere.

Matches:

["Node", "MongoDB", "Kafka"]
["Kafka", "Node"]
["Node", "Kafka", "Redis"]

Does NOT match:

["Node", "MongoDB"]  // Kafka missing

Think:

$all = Contains these values
Real-Life Example

Data:

[
 { skills:["Node","MongoDB","Kafka"] },
 { skills:["Node","MongoDB"] },
 { skills:["Kafka","Redis"] },
 { skills:["Node","Kafka","Redis"] }
]
$all
db.users.find({
  skills:{
    $all:["Node","Kafka"]
  }
})

Result:

{ skills:["Node","MongoDB","Kafka"] }
{ skills:["Node","Kafka","Redis"] }

Because both values exist.

$eq
db.users.find({
  skills:{
    $eq:["Node","Kafka"]
  }
})

Result:

No documents

Because none of the arrays are exactly:

["Node","Kafka"]
Easy Interview Trick

Imagine:

skills = ["Node", "MongoDB", "Kafka"]
$all

Ask:

Does it contain Node?
Does it contain Kafka?

If yes → Match ✅

$eq

Ask:

Is the entire array exactly equal?
Same values?
Same length?
Same order?

If yes → Match ✅

Otherwise ❌

Quick Comparison
Operator	Meaning
$all: ["Node","Kafka"]	Contains Node and Kafka anywhere
$eq: ["Node","Kafka"]	Array must be exactly ["Node","Kafka"]
Interview Answer

$all checks whether an array contains all specified elements, regardless of order and even if additional elements exist. $eq requires the entire array to match exactly, including the same values, order, and length. For skill searches, tags, and filters, $all is common. For exact array comparisons, use $eq.