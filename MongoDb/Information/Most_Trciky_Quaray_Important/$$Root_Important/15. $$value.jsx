15. $$value

Used with $reduce.

Example:

{
  $project: {
    total: {
      $reduce: {
        input: "$numbers",
        initialValue: 0,
        in: {
          $add: ["$$value", "$$this"]
        }
      }
    }
  }
}

Input:

{
  numbers: [10, 20, 30]
}

Process:

value = 0
       +
10
↓
10


10 + 20
↓
30


30 + 30
↓
60

Output:

{
  total: 60
}