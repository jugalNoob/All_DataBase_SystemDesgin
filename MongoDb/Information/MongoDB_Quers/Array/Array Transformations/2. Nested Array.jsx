2. Nested Array

Array inside another array.

Data
{
  marks: [
    [10,20],
    [30,40]
  ]
}

Access:

db.users.aggregate([
  {
    $project: {
      firstArray: {
        $arrayElemAt: ["$marks", 0]
      }
    }
  }
])

Output:

[10,20]