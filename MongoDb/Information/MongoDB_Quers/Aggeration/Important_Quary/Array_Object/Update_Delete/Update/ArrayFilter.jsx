you want to increment only the object whose hours is 2, use arrayFilters to match on the hours field.

Document
{
  name: "Priya",
  timers: [
    { task: "Coding", hours: 6 },
    { task: "Meeting", hours: 2 },
    { task: "Coding", hours: 5 }
  ]
}
Increment only hours: 2
db.objectarray.updateOne(
  { name: "Priya" },
  {
    $inc: {
      "timers.$[t].hours": 1
    }
  },
  {
    arrayFilters: [
      { "t.hours": 2 }
    ]
  }
)
Result
{
  name: "Priya",
  timers: [
    { task: "Coding", hours: 6 },
    { task: "Meeting", hours: 3 },
    { task: "Coding", hours: 5 }
  ]
}

Only the second object is updated because only it has hours: 2.

If you want to update by multiple conditions

For example, increment only when:

task = "Meeting"
hours = 2
db.objectarray.updateOne(
  { name: "Priya" },
  {
    $inc: {
      "timers.$[t].hours": 1
    }
  },
  {
    arrayFilters: [
      {
        "t.task": "Meeting",
        "t.hours": 2
      }
    ]
  }
)
If you want to increment all objects where hours >= 5
db.objectarray.updateOne(
  { name: "Priya" },
  {
    $inc: {
      "timers.$[t].hours": 1
    }
  },
  {
    arrayFilters: [
      {
        "t.hours": { $gte: 5 }
      }
    ]
  }
)

Result:

timers: [
  { task: "Coding", hours: 7 },
  { task: "Meeting", hours: 2 },
  { task: "Coding", hours: 6 }
]
Interview tip

Think of arrayFilters like a WHERE clause for array elements:

arrayFilters: [
  { "t.hours": 2 }
]

means:

"For each object t in the timers array, if t.hours == 2, apply the update."

This is one of the most powerful ways to update specific objects inside an array in MongoDB.