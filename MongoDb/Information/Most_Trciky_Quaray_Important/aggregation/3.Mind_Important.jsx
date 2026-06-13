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
New Concept
$$ROOT

means:

Entire document
3. Find Duplicate Emails
Question
Find duplicate users by email.
Solution
db.users.aggregate([
  {
    $group: {
      _id: "$email",
      count: {
        $sum: 1
      }
    }
  },
  {
    $match: {
      count: {
        $gt: 1
      }
    }
  }
])
Result
Only emails appearing more than once.

Very common interview question.

4. Monthly Revenue Report
Question
How much revenue was generated each month?
Solution
db.orders.aggregate([
  {
    $group: {
      _id: {
        month: {
          $month: "$createdAt"
        }
      },
      revenue: {
        $sum: "$amount"
      }
    }
  }
])
Output
{
 _id: { month: 1 },
 revenue: 5000
}

Real-world:

Dashboard
Reports
Analytics
5. Most Active User
Question
Who performed the most actions?
Collection
logs
Solution
db.logs.aggregate([
  {
    $group: {
      _id: "$userId",
      actions: {
        $sum: 1
      }
    }
  },
  {
    $sort: {
      actions: -1
    }
  },
  {
    $limit: 1
  }
])
Most Important Interview Question
Orders + Users Join

Users:

{
 _id:1,
 name:"Jugal"
}

Orders:

{
 userId:1,
 amount:500
}
Question
Show order with user details.
Solution
db.orders.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  }
])
Interview Answer
MongoDB JOIN = $lookup
Fresher Aggregation Roadmap
Level 1
✓ $match
✓ $project
✓ $sort
✓ $limit
✓ $skip

Level 2
✓ $group
✓ $sum
✓ $avg
✓ $max
✓ $min

Level 3
✓ $lookup
✓ $unwind
✓ $count

Level 4
✓ Top Customer
✓ Duplicate Records
✓ Monthly Revenue
✓ Latest Order
✓ Most Active User

Level 5 (Later)
✓ $facet
✓ $bucket
✓ $$ROOT
✓ $expr
✓ Window Functions

If you can explain and write the queries for Top Customer, Duplicate Emails, Latest Order Per User, Monthly Revenue, and $lookup joins, that's already a strong MongoDB aggregation skill set for most fresher backend interviews.