{
  $bucket: {
    groupBy: <field>,
    boundaries: [ <min>, <range1>, <range2>, ..., <max> ],
    default: "Other",
    output: {
      count: { $sum: 1 }
    }
  }
}


[
  { "_id": 0, "count": 1 },        // age 0 ≤ x < 30 → Alice
  { "_id": 30, "count": 1 },       // age 30 ≤ x < 40 → Bob
  { "_id": "Other", "count": 1 }   // age ≥ 40 → Charlie
]


⚠ Key Points:
$bucket requires numeric groupBy field if using numeric boundaries.
The _id in the result is the lower boundary of the bucket (or the default value for the default bucket).
$avg calculates average of the field inside the bucket, you can use $sum, $min, $max, $push, etc.
Boundaries are inclusive of lower bound, exclusive of upper bound.




db.users.aggregate([
  {
    $bucket: {
      groupBy: "$age",
      boundaries: [0, 18, 30, 50, 100],
      default: "Other",
      output: {
        count: { $sum: 1 }
      }
    }
  }
])




db.users.aggregate([
  {
    $bucket: {
      groupBy: "$age",
      boundaries: [0, 18, 30, 50, 100],
      default: "Other",
      output: {
        count: { $sum: 1 },
        avgSalary: { $avg: "$salary" }
      }
    }
  }
])





✅ Correct query
db.manapis.aggregate([
  {
    $bucket: {
      groupBy: "$age",
      boundaries: [0, 30, 40],
      default: "40+",
      output: {
        count: { $sum: 1 },
        minAge: { $min: "$age" },
        maxAge: { $max: "$age" },
        avgAge: { $avg: "$age" }
      }
    }
  }
])