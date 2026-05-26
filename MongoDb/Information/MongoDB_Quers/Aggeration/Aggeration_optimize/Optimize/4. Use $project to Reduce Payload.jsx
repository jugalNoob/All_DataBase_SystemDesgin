4. Use $project to Reduce Payload

Bad:

[
  { $match: { status: "ACTIVE" } }
]

returns full documents.

Better:

[
  { $match: { status: "ACTIVE" } },
  {
    $project: {
      name: 1,
      email: 1
    }
  }
]

Why?

Less network bandwidth
Less memory
Faster pipeline