db.users.aggregate([
  { $match: { active: true } },   // filter early
  { $project: { name: 1 } },      // reduce size
  { $lookup: {...} },             // join later
  { $group: {...} },              // aggregate
  { $limit: 10 }                  // limit
])
