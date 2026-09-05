3. Multi-Level Arrays

Deep nesting.

Data
{
  data: [
    [
      [1,2],
      [3,4]
    ]
  ]
}

Structure:

Level 1
  ↓
Level 2
  ↓
Level 3


Flatten One Level



db.users.aggregate([
  {
    $project: {
      flat: {
        $reduce: {
          input: "$data",
          initialValue: [],
          in: {
            $concatArrays: [
              "$$value",
              "$$this"
            ]
          }
        }
      }
    }
  }
])

Output:

[
  [1,2],
  [3,4]
]