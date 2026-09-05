14. $$this

Very important with $map, $filter, etc.

Example:

{
  $project: {
    numbers: {
      $map: {
        input: "$numbers",
        as: "number",
        in: { $multiply: ["$$number", 2] }
      }
    }
  }
}

You can also use the default:

$$this

Example:

{
  $project: {
    numbers: {
      $map: {
        input: "$numbers",
        in: { $multiply: ["$$this", 2] }
      }
    }
  }
}

Input:

{
  numbers: [1, 2, 3]
}

Output:

{
  numbers: [2, 4, 6]
}
15. $$value