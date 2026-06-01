System Design Example
Flash Sale
1000 Orders Arrive
       │
       ▼
 Kafka Topic
       │
       ▼
 Consumer
       │
       ▼
 bulkWrite()
       │
       ▼
 MongoDB

Instead of:

1000 updateOne()

Use:

1 bulkWrite()

This greatly reduces database load.

Interview Answer

When would you use bulkWrite?

I use bulkWrite when multiple insert, update, delete, or replace operations need to be executed together. It reduces network round trips, improves throughput, and is commonly used for CSV imports, Kafka consumers, inventory updates, analytics processing, notification systems, and batch jobs. It is especially useful in high-scale backend systems where thousands of database operations are processed together.





This depends on the ordered option in bulkWrite().

1. Ordered Mode (Default)
await User.bulkWrite(operations, {
  ordered: true
});

MongoDB executes operations one by one.

Example:

[
  { insertOne: { document: { _id: 1, name: "A" } } },
  { updateOne: { filter: { _id: 2 }, update: { $set: { age: 25 } } } },
  { insertOne: { document: { _id: 1, name: "Duplicate" } } }, // FAIL
  { deleteOne: { filter: { _id: 5 } } }
]

Execution:

Operation 1 ✅
Operation 2 ✅
Operation 3 ❌ Duplicate Key Error
Operation 4 ❌ Not Executed

Result:

Already completed operations remain committed.
Remaining operations stop.

MongoDB does NOT rollback operations 1 and 2.

2. Unordered Mode
await User.bulkWrite(operations, {
  ordered: false
});

Execution:

Operation 1 ✅
Operation 2 ✅
Operation 3 ❌
Operation 4 ✅

MongoDB continues processing even if one operation fails.

Result:

Success operations succeed.
Failed operations fail.
Important Interview Point

Many developers think:

bulkWrite = transaction

❌ Wrong

bulkWrite is not a transaction.

If some operations succeed before a failure:

Insert ✅
Update ✅
Delete ❌

MongoDB will keep:

Insert ✅
Update ✅

There is no automatic rollback.

If You Need "All or Nothing"

Use a transaction.

const session = await mongoose.startSession();

try {
  session.startTransaction();

  await User.insertOne([{ name: "A" }], { session });

  await User.updateOne(
    { _id: 1 },
    { $set: { age: 25 } },
    { session }
  );

  await User.deleteOne(
    { _id: 2 },
    { session }
  );

  await session.commitTransaction();
} catch (err) {
  await session.abortTransaction();
}

Now:

Insert ✅
Update ✅
Delete ❌

Result:

Everything rolled back.
Nothing saved.
Interview Question



What is the difference between bulkWrite and Transactions?


| bulkWrite                       | Transaction                        |
| ------------------------------- | ---------------------------------- |
| Faster                          | Slower                             |
| Batch operations                | Atomic operations                  |
| No rollback                     | Rollback supported                 |
| Some ops may succeed, some fail | All succeed or all fail            |
| Used for imports, Kafka batches | Used for payments, banking, orders |



