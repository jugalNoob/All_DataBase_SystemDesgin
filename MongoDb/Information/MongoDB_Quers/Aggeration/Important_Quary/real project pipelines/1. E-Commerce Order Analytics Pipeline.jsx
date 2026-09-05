🚀 1. E-Commerce Order Analytics Pipeline (Very Common)
🎯 Problem

You want:

total orders per user
total spending
only completed orders
sorted by highest spender
📦 Data
{
  userId: 1,
  amount: 500,
  status: "completed"
}
✅ Pipeline
db.orders.aggregate([
  {
    $match: {
      status: "completed"
    }
  },
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" },
      totalOrders: { $sum: 1 }
    }
  },
  {
    $sort: { totalSpent: -1 }
  },
  {
    $limit: 10
  }
])
🧠 Real System Use

Used in:

Amazon seller dashboard
Flipkart analytics
payment systems