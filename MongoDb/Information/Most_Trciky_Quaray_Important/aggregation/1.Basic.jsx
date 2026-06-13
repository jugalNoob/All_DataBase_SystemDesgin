After $match, $group, $lookup, $project, $sort, they typically ask real business problems.

Level 1 (Intermediate)


Top 5 Highest Spending Customers


db.orders.aggregate([
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" }
    }
  },
  {
    $sort: { totalSpent: -1 }
  },
  {
    $limit: 5
  }
])

Asked as:

Show me the top customers by revenue.

Level 2 (Intermediate)

Find Duplicate Emails

db.users.aggregate([
  {
    $group: {
      _id: "$email",
      count: { $sum: 1 }
    }
  },
  {
    $match: {
      count: { $gt: 1 }
    }
  }
])

Interview Question:

How do you find duplicate records in MongoDB?
Level 3 (Important)
SQL INNER JOIN Equivalent
db.orders.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  },
  {
    $unwind: "$user"
  }
])

Question:

How does MongoDB perform joins?

Answer:

$lookup + $unwind
Level 4 (Very Common)
Latest Order Per User
db.orders.aggregate([
  {
    $sort: {
      createdAt: -1
    }
  },
  {
    $group: {
      _id: "$userId",
      latestOrder: {
        $first: "$$ROOT"
      }
    }
  }
])
Why tricky?

Many developers know $group.

Fewer know:

$first
$$ROOT
Level 5 (Senior)
Total Revenue Per Month
db.orders.aggregate([
  {
    $group: {
      _id: {
        month: { $month: "$createdAt" },
        year: { $year: "$createdAt" }
      },
      revenue: {
        $sum: "$amount"
      }
    }
  }
])

Real-world:

Dashboard
Analytics
Reports
Level 6 (Senior)
Most Sold Product
db.orders.aggregate([
  {
    $group: {
      _id: "$productId",
      sold: { $sum: 1 }
    }
  },
  {
    $sort: {
      sold: -1
    }
  },
  {
    $limit: 1
  }
])
Level 7 (Senior)
Average Order Value
db.orders.aggregate([
  {
    $group: {
      _id: null,
      avgOrder: {
        $avg: "$amount"
      }
    }
  }
])

Business Metric

AOV (Average Order Value)
Level 8 (Advanced)
MongoDB Window Functions

MongoDB 5+ introduced:

$setWindowFields

Equivalent to SQL:

ROW_NUMBER()
RANK()
LAG()
LEAD()

Example:

db.sales.aggregate([
  {
    $setWindowFields: {
      sortBy: { amount: -1 },
      output: {
        rank: {
          $rank: {}
        }
      }
    }
  }
])
Interview Question
Can MongoDB perform ranking?

Answer:

Yes, using $setWindowFields + $rank
Level 9 (Advanced)
Running Total
db.sales.aggregate([
  {
    $setWindowFields: {
      sortBy: { date: 1 },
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

Equivalent SQL:

SUM(amount) OVER(...)
Level 10 (Expert)
Top N Products Per Category

This is a favorite senior-level question.

Uses:

$group
$sort
$push
$slice

Example:

db.products.aggregate([
  {
    $sort: {
      sales: -1
    }
  },
  {
    $group: {
      _id: "$category",
      products: {
        $push: "$$ROOT"
      }
    }
  },
  {
    $project: {
      top3: {
        $slice: ["$products", 3]
      }
    }
  }
])