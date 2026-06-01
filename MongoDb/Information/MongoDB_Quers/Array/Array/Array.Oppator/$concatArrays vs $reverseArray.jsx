$concatArrays
Purpose

Combine multiple arrays into one larger array.

Example

Data:

{
  tags: ["Node", "MongoDB"],
  categories: ["Backend", "Database"]
}

Query:

{
  $project: {
    result: {
      $concatArrays: [
        "$tags",
        "$categories"
      ]
    }
  }
}

Output:

{
  result: [
    "Node",
    "MongoDB",
    "Backend",
    "Database"
  ]
}

Think:

Array1 + Array2



Real Use Case

User interests:

tags: ["Node","MongoDB"]
skills: ["Kafka","Redis"]

Merge them:

{
  $concatArrays:[
    "$tags",
    "$skills"
  ]
}

Output:

[
  "Node",
  "MongoDB",
  "Kafka",
  "Redis"
]


:::::::::::::::::::::::::---:::::::::::

$reverseArray


$reverseArray
Purpose

Reverse the order of elements inside one array.

Example

Data:

{
  tags: [
    "Node",
    "MongoDB",
    "Kafka"
  ]
}

Query:

{
  $project:{
    reversed:{
      $reverseArray:"$tags"
    }
  }
}

Output:

{
  reversed:[
    "Kafka",
    "MongoDB",
    "Node"
  ]
}

Think:

First becomes Last
Last becomes First
Visual Difference
Original
["Node","MongoDB","Kafka"]
$reverseArray
["Kafka","MongoDB","Node"]

Same array.

Just reversed.

$concatArrays
["Node","MongoDB"]
+
["Kafka","Redis"]

Result:

[
 "Node",
 "MongoDB",
 "Kafka",
 "Redis"
]

Arrays merged together.

Easy Memory Trick
$concatArrays
CONCAT
=
JOIN
=
MERGE ARRAYS
[A,B]
+
[C,D]

↓

[A,B,C,D]
$reverseArray
REVERSE
=
FLIP ORDER
[A,B,C,D]

↓

[D,C,B,A]
Real Interview Example

Input:

{
  oldSkills:["Node","MongoDB"],
  newSkills:["Kafka","Redis"]
}
$concatArrays
{
  $concatArrays:[
    "$oldSkills",
    "$newSkills"
  ]
}

Output:

[
  "Node",
  "MongoDB",
  "Kafka",
  "Redis"
]
$reverseArray
{
  $reverseArray:"$oldSkills"
}

Output:

[
  "MongoDB",
  "Node"
]
Interview One-Liner



| Operator        | What it does                                     |
| --------------- | ------------------------------------------------ |
| `$concatArrays` | Combines multiple arrays into one array          |
| `$reverseArray` | Reverses the order of elements in a single array |



So:

$concatArrays → Merge Arrays

$reverseArray → Flip Array

They solve completely different problems.


