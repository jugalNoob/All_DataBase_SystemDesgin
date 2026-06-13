Tricky Interview Question
Q: Which is better for incrementing page views?
db.manapis.findOneAndUpdate(
  { _id: 1 },
  { $inc: { views: 1 } },
  { returnDocument: "after" }
)

✅ Better choice because:

Increment happens atomically.
Returns latest value immediately.
No extra query needed.
Q: Which is better for marking all adults?
db.manapis.updateMany(
  { age: { $gte: 18 } },
  { $set: { status: "ADULT" } }
)

✅ Better choice because:

One query updates thousands of documents.
Efficient bulk operation.
Memory Trick
findOneAndUpdate
    ↓
Find + Update + Return Document

updateMany
    ↓
Update Many + Return Counts

This distinction is asked frequently in MongoDB and Node.js backend interviews.