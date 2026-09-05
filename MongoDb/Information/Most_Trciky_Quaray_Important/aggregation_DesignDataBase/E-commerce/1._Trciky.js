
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



First master these 5 real-world aggregation interview problems.

1. Top Customer By Spending


Collections
orders

{
  userId: 1,
  amount: 100
}

{
  userId: 1,
  amount: 200
}

{
  userId: 2,
  amount: 500
}
Question

Which customer spent the most money?

Solution


db.orders.aggregate([
  {
    $group: {
      _id: "$userId",
      totalSpent: {
        $sum: "$amount"
      }
    }
  },
  {
    $sort: {
      totalSpent: -1
    }
  },
  {
    $limit: 1
  }
])


Pipeline Thinking



Orders
 ↓
Group By User
 ↓
Calculate Total
 ↓
Sort Desc
 ↓
Take Top 1


2. Latest Order Per User

Question


Show the latest order of every user.


Data
{
 userId:1,
 amount:100,
 createdAt:"2025-01-01"
}

{
 userId:1,
 amount:200,
 createdAt:"2025-05-01"
}
Solution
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

db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      users: {
        $push: "$$ROOT"
      }
    }
  }
])


New Concept


$$ROOT

means:

Entire document
