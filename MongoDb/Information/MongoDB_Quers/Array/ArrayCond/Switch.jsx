2. $switch

Used when you have multiple conditions.

Think:

if
else if
else if
else
Example: Grade System

Data:

{
  name: "Jugal",
  marks: 85
}

Query:

db.students.aggregate([
  {
    $project: {
      grade: {
        $switch: {
          branches: [
            {
              case: { $gte: ["$marks", 90] },
              then: "A+"
            },
            {
              case: { $gte: ["$marks", 80] },
              then: "A"
            },
            {
              case: { $gte: ["$marks", 70] },
              then: "B"
            }
          ],
          default: "C"
        }
      }
    }
  }
])

Output:

{
  grade: "A"
}
$switch with Arrays

Data:

{
  scores: [95, 80, 60, 30]
}

Query:

db.students.aggregate([
  {
    $project: {
      grades: {
        $map: {
          input: "$scores",
          as: "score",
          in: {
            $switch: {
              branches: [
                {
                  case: { $gte: ["$$score", 90] },
                  then: "A"
                },
                {
                  case: { $gte: ["$$score", 70] },
                  then: "B"
                },
                {
                  case: { $gte: ["$$score", 40] },
                  then: "C"
                }
              ],
              default: "F"
            }
          }
        }
      }
    }
  }
])

Output:

{
  grades: [
    "A",
    "B",
    "C",
    "F"
  ]
}


