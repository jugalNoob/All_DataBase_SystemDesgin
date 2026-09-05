7. Use $setWindowFields (ADVANCED)

Very important for senior interviews.

Example: running total.

db.sales.aggregate([
  {
    $setWindowFields: {
      sortBy: { createdAt: 1 },
      output: {
        runningTotal: {
          $sum: "$amount",
          window: {
            documents: ["unbounded", "current"]
          }
        }
      }
    }
  }
])

Used in:

Banking
Analytics
Leaderboards
Time-series systems