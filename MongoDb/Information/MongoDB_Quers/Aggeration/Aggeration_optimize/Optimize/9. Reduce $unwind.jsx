9. Reduce $unwind

$unwind can explode documents.

Example:

{
  $unwind: "$items"
}

If 1 document has 1000 items:


→ becomes 1000 documents.

Optimization:

Use filtering before unwind.

[
  { $match: { status: "ACTIVE" } },
  { $unwind: "$items" }
]


::::::::::::::::::::::::::::::::::0----:::


What $unwind Means

$unwind breaks an array into multiple documents.

Example Data
{
  _id: 1,
  name: "Jugal",
  hobbies: ["Cricket", "Coding", "Reading"]
}
After $unwind
{
  _id: 1,
  name: "Jugal",
  hobbies: "Cricket"
}

{
  _id: 1,
  name: "Jugal",
  hobbies: "Coding"
}

{
  _id: 1,
  name: "Jugal",
  hobbies: "Reading"
}

One document became 3 documents.



What $limit: 2 Does

After unwinding:

[
  { name: "Jugal", hobbies: "Cricket" },
  { name: "Jugal", hobbies: "Coding" },
  { name: "Jugal", hobbies: "Reading" }
]

$limit: 2


