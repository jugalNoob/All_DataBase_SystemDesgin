$[identifier]
Only array elements matching an arrayFilters condition



1. $ → Update the first matching array element
db.objectarray.updateOne(
  {
    name: "Shyam",
    "timers.status": "Completed"
  },
  {
    $inc: {
      "timers.$.hours": 1
    }
  }
)

Example document:

{
  name: "Shyam",
  timers: [
    { task: "Coding", hours: 5, status: "Completed" },
    { task: "Testing", hours: 3, status: "Completed" },
    { task: "Review", hours: 2, status: "Pending" }
  ]
}

Result:

{
  name: "Shyam",
  timers: [
    { task: "Coding", hours: 6, status: "Completed" }, // ✅ Updated
    { task: "Testing", hours: 3, status: "Completed" }, // Not updated
    { task: "Review", hours: 2, status: "Pending" }
  ]
}

$ updates only the first array element that matches status: "Completed".





2. $[] → Update all array elements
db.objectarray.updateOne(
  {
    name: "Shyam"
  },
  {
    $inc: {
      "timers.$[].hours": 1
    }
  }
)

Result:

{
  name: "Shyam",
  timers: [
    { task: "Coding", hours: 6, status: "Completed" }, // ✅
    { task: "Testing", hours: 4, status: "Completed" }, // ✅
    { task: "Review", hours: 3, status: "Pending" }     // ✅
  ]
}

Every object in the timers array is updated.






10. Update

Update Jugal's rating.  first Update Important 

db.objectarray.updateOne(
  {
    name: "Shyam",
    "timers.status": "Completed"
  },
  {
    $inc: {
      "timers.$[].hours": 1
    }
  }
)





Example Document
{
  name: "Shyam",
  timers: [
    { task: "Coding", hours: 5, status: "Completed" },
    { task: "Testing", hours: 3, status: "Pending" },
    { task: "Review", hours: 2, status: "Completed" }
  ]
}
Example 1: Update only Completed timers
db.objectarray.updateOne(
  { name: "Shyam" },
  {
    $inc: {
      "timers.$[t].hours": 1
    }
  },
  {
    arrayFilters: [
      { "t.status": "Completed" }
    ]
  }
)
How it works
t is just a variable name (identifier).
MongoDB checks every object in timers.
Only objects where t.status == "Completed" are updated.
Before
timers: [
  { task: "Coding", hours: 5, status: "Completed" },
  { task: "Testing", hours: 3, status: "Pending" },
  { task: "Review", hours: 2, status: "Completed" }
]
After
timers: [
  { task: "Coding", hours: 6, status: "Completed" }, // ✅
  { task: "Testing", hours: 3, status: "Pending" },  // ❌
  { task: "Review", hours: 3, status: "Completed" }  // ✅
]
Example 2: Update hours greater than 4
db.objectarray.updateOne(
  { name: "Shyam" },
  {
    $set: {
      "timers.$[t].status": "High Workload"
    }
  },
  {
    arrayFilters: [
      { "t.hours": { $gt: 4 } }
    ]
  }
)

Only timers with hours > 4 get their status changed.

Visual Difference
timers = [
  { hours: 5, status: "Completed" }
  { hours: 3, status: "Pending" }
  { hours: 2, status: "Completed" }
]

$      → First matching only
         ✅ 5

$[]    → All
         ✅ 5
         ✅ 3
         ✅ 2

$[t] + arrayFilters
         Condition: status = Completed

         ✅ 5
         ❌ 3
         ✅ 2
Interview Rule
Operator	Meaning
$	Update the first matching array element.
$[]	Update every array element.
$[t] + arrayFilters	Update only the array elements that satisfy the filter.
Easy way to remember
$      = First

$[]    = All

$[t]   = Filtered (Selected)

