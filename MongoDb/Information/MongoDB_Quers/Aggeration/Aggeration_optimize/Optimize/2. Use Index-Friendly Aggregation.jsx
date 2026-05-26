2. Use Index-Friendly Aggregation

Aggregation can use indexes.

Example:

db.orders.aggregate([
  {
    $match: {
      userId: ObjectId("123"),
      status: "PAID"
    }
  }
])

Create compound index:

db.orders.createIndex({
  userId: 1,
  status: 1
})

Without index:

COLLSCAN
full collection scan

With index:

IXSCAN
much faster