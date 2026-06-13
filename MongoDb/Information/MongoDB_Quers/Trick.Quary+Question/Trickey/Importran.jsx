db.manapis.aggregate([
  {
    $facet: {
      totalUsers: [
        { $count: "count" }
      ],
      adults: [
        { $match: { age: { $gte: 18 } } },
        { $count: "count" }
      ],
      top5Oldest: [
        { $sort: { age: -1 } },
        { $limit: 5 }
      ]
    }
  }
])