Interview-Level Example
Object → Array → Filter
db.users.aggregate([
  {
    $project: {
      profileArray: {
        $filter: {
          input: {
            $objectToArray: "$profile"
          },
          as: "item",
          cond: {
            $eq: [
              "$$item.k",
              "name"
            ]
          }
        }
      }
    }
  }
])

Output:

[
  {
    k: "name",
    v: "Jugal"
  }
]
Quick Revision

| Operator                    | Purpose                       |
| --------------------------- | ----------------------------- |
| `$reduce` + `$concatArrays` | Flatten arrays                |
| `$arrayElemAt`              | Access nested arrays          |
| `$arrayToObject`            | Array → Object                |
| `$objectToArray`            | Object → Array                |
| `$map`                      | Transform array               |
| `$filter`                   | Filter array                  |
| `$reduce`                   | Merge/accumulate array values |



Most Important for Interviews

Focus on these first:

$arrayToObject
$objectToArray
$map
$filter
$reduce
$concatArrays
$arrayElemAt

These operators appear frequently in MongoDB aggregation interviews and real-world analytics, reporting, and data-transformation pipelines.