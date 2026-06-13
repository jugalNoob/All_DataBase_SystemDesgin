db.manapis.aggregate([
  { $match: { age: { $gt: 18 } } },
  { $project: { _id: 0, name: 1, age: 1 } },
  { $sort: { age: 1 } }, {$limit:5}
])