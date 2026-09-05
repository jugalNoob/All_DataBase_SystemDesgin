9. $mergeObjects

Very useful when you want to combine objects.

Example:

{
  $replaceWith: {
    $mergeObjects: [
      "$$ROOT",
      {
        role: "admin"
      }
    ]
  }
}

Input:

{
  name: "Jugal",
  age: 26
}

Output:

{
  name: "Jugal",
  age: 26,
  role: "admin"
}

If the same field exists, the later object wins.

{
  $mergeObjects: [
    "$$ROOT",
    { age: 30 }
  ]
}

Result:

{
  name: "Jugal",
  age: 30
}