db.manapis.aggregate([
  {
    $project: {
      jugalsharma: {
        $cond: {
          if: { $eq: ["$age", 18] },
          then: { $toUpper: "$name" },
          else: "$$REMOVE"
        }
      }
    }
  }
])




Option 2 (Recommended)

Return the original name if age is not 18.

db.manapis.aggregate([
  {
    $project: {
      jugalsharma: {
        $cond: {
          if: { $eq: ["$age", 18] },
          then: { $toUpper: "$name" },
          else: "$name"
        }
      }
    }
  }
])
Output
[
  { jugalsharma: "JUGAL" },
  { jugalsharma: "Rahul" },
  { jugalsharma: "AMIT" },
  { jugalsharma: "Priya" }
]
Option 3 (Using $$REMOVE)

If you only want the field when age = 18:

db.manapis.aggregate([
  {
    $project: {
      jugalsharma: {
        $cond: {
          if: { $eq: ["$age", 18] },
          then: { $toUpper: "$name" },
          else: "$$REMOVE"
        }
      }
    }
  }
])
Output
[
  { jugalsharma: "JUGAL" },
  {},
  { jugalsharma: "AMIT" },
  {}
]
$cond Syntax
{
  $cond: {
    if: <condition>,
    then: <value if true>,
    else: <value if false>
  }
}

Think of it like an if...else statement in JavaScript:

if (age === 18) {
    return name.toUpperCase();
} else {
    return name;
}

This is exactly what $cond does inside a MongoDB aggregation pipeline.