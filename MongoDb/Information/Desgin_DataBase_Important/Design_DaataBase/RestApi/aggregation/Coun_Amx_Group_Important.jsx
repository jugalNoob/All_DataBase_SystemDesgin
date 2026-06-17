db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  },
  {
    $sort: {
      _id: 1
    }
  }
]) vs db.manapis.aggregate([{$sort:{age:1}},
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  }
]) this number so differnet why explain easy 


$sort before $group
  ↓
sorts original documents

$sort after $group
  ↓
sorts grouped results

For counting ages, the safest pattern is:



Important check specfiyes

db.manapis.aggregate([
  {
    $match: {
      age: 60
    }
  },
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  }
])


You can use MongoDB Aggregation.

Suppose data:

[
  { age: 18 },
  { age: 18 },
  { age: 18 },
  { age: 19 },
  { age: 19 },
  { age: 20 },
  { age: 20 },
  { age: 22 }
]
Count each age
db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  }
])

Result:

[
  { _id: 18, count: 3 },
  { _id: 19, count: 2 },
  { _id: 20, count: 2 },
  { _id: 22, count: 1 }
]
Age with highest count


db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  },
  {
    $sort: {
      count: -1
    }
  },
  {
    $limit: 1
  }
])

Result:

[
  { _id: 18, count: 3 }
]

Meaning age 18 appears the most.

Maximum age
db.manapis.aggregate([
  {
    $group: {
      _id: null,
      maxAge: { $max: "$age" }
    }
  }
])

Result:

[
  {
    _id: null,
    maxAge: 22
  }
]
Minimum age
db.manapis.aggregate([
  {
    $group: {
      _id: null,
      minAge: { $min: "$age" }
    }
  }
])

Result:

[
  {
    _id: null,
    minAge: 18
  }
]
Get count, min, max, avg together
db.manapis.aggregate([
  {
    $group: {
      _id: null,
      totalUsers: { $sum: 1 },
      maxAge: { $max: "$age" },
      minAge: { $min: "$age" },
      avgAge: { $avg: "$age" }
    }
  }
])

Result:

[
  {
    _id: null,
    totalUsers: 8,
    maxAge: 22,
    minAge: 18,
    avgAge: 19.25
  }
]

These are very common MongoDB interview aggregation questions:

Count duplicates by field
Most frequent value
Max/Min value
Average value
Group by field and count occurrences.