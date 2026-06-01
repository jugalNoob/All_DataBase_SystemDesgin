hese are Aggregation Conditional Operators. They are often used with arrays, $map, $filter, and $project.

1. $cond

Works like an if-else statement.

Syntax
{
  $cond: {
    if: <condition>,
    then: <true_value>,
    else: <false_value>
  }
}
Example 1: Student Pass/Fail

Data:

{
  name: "Jugal",
  marks: 80
}

Query:

db.students.aggregate([
  {
    $project: {
      name: 1,
      result: {
        $cond: {
          if: { $gte: ["$marks", 40] },
          then: "Pass",
          else: "Fail"
        }
      }
    }
  }
])

Output:

{
  name: "Jugal",
  result: "Pass"
}
$cond with Arrays

Data:

{
  name: "Jugal",
  scores: [20, 50, 80]
}

Convert each score to Pass/Fail.

db.students.aggregate([
  {
    $project: {
      result: {
        $map: {
          input: "$scores",
          as: "score",
          in: {
            $cond: {
              if: { $gte: ["$$score", 40] },
              then: "Pass",
              else: "Fail"
            }
          }
        }
      }
    }
  }
])

Output:

{
  result: [
    "Fail",
    "Pass",
    "Pass"
  ]
}