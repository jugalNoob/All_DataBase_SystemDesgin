6. Use $facet for Multi Analytics

Real company dashboards use this heavily.

Example:

db.orders.aggregate([
  {
    $facet: {
      totalSales: [
        {
          $group: {
            _id: null,
            total: { $sum: "$amount" }
          }
        }
      ],

      totalOrders: [
        {
          $count: "count"
        }
      ],

      topCountries: [
        {
          $group: {
            _id: "$country",
            total: { $sum: 1 }
          }
        },
        { $sort: { total: -1 } },
        { $limit: 5 }
      ]
    }
  }
])

One query → multiple analytics.

Used in:

Admin dashboards
Finance systems
Analytics APIs