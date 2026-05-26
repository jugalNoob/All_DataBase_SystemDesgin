10. Use Pagination Inside Aggregation

Bad:

db.posts.aggregate([
  { $sort: { createdAt: -1 } }
])

Good:

db.posts.aggregate([
  { $sort: { createdAt: -1 } },
  { $skip: 0 },
  { $limit: 20 }
])

Production systems NEVER return huge datasets.