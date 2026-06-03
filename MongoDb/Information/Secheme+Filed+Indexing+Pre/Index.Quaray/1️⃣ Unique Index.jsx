1️⃣ Unique Index

// and what is Indexing

Purpose: Prevent duplicate values in a field

Syntax:

// Fast search only
db.users.createIndex({ email: 1 })

// Fast search + no duplicates
db.users.createIndex(
  { email: 1 },
  { unique: true }
)


MongoDB prevents the duplicate from being inserted.

Easy Interview Answer

A Unique Index does not remove existing duplicate documents. If duplicates already exist, index creation fails with a duplicate key error. You must clean up the duplicate data first, then create the unique index. After the index is created, MongoDB prevents future duplicates automatically.



Example:

{ email: "alice@example.com" }
{ email: "bob@example.com" }
{ email: "alice@example.com" }  // ❌ duplicate, MongoDB will reject


Use case: User login systems, unique IDs, SKU numbers

✅ Guarantees data integrity




db.manapis.aggregate([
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