These two queries do different things.

Query 1: $cond inside $project
db.manapis.aggregate([
  {
    $project: {
      uiuyx: {
        $cond: {
          if: { $gte: ["$age", 18] },
          then: { $toUpper: "$name" },
          else: 0
        }
      }
    }
  }
])
Input
[
  { name: "jugal", age: 20 },
  { name: "anku", age: 15 }
]
Output
[
  { uiuyx: "JUGAL" },
  { uiuyx: 0 }
]

What happens?

All documents are returned.
If age >= 18 → uppercase name.
Otherwise → 0.
Query 2: $match then $project
db.manapis.aggregate([
  {
    $match: {
      age: { $gt: 18 }
    }
  },
  {
    $project: {
      upper: { $toUpper: "$name" }
    }
  }
])
Input
[
  { name: "jugal", age: 20 },
  { name: "anku", age: 15 }
]
Output
[
  { upper: "JUGAL" }
]

What happens?

Documents with age ≤ 18 are removed.
Only matching documents continue in the pipeline.
Then names are converted to uppercase.
Performance Difference
Better for filtering large data
$match → $project

Why?

$match reduces documents early.
Fewer documents go through later stages.
MongoDB can use indexes with $match.

Example:

db.manapis.aggregate([
  { $match: { age: { $gt: 18 } } },
  { $project: { upper: { $toUpper: "$name" } } }
])

This is usually preferred when you don't need the non-matching documents.

Simple Rule
Query	Returns
$project + $cond	All documents, but values change conditionally
$match + $project	Only matching documents
$match first	Usually faster for large collections
Interview answer
Use $cond when you want to keep every document and compute different values based on a condition.
Use $match when you want to filter out documents completely before further processing.