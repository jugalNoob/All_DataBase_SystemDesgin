🔥 Transactions in MongoDB

A transaction allows you to execute multiple operations as a single unit.

👉 Either all succeed
👉 Or all fail (rollback)

This gives ACID guarantees.

🧠 Why Transactions Are Needed?

Without transaction:

// 1. Deduct money
// 2. Add money to another account


If step 2 fails → money deducted but not credited ❌

With transaction → both succeed or both rollback ✅

✅ Basic Example (Money Transfer)
const session = await mongoose.startSession();
session.startTransaction();

try {
  await Account.updateOne(
    { _id: "A" },
    { $inc: { balance: -100 } },
    { session }
  );

  await Account.updateOne(
    { _id: "B" },
    { $inc: { balance: 100 } },
    { session }
  );

  await session.commitTransaction();
  session.endSession();

} catch (error) {
  await session.abortTransaction();
  session.endSession();
}

🔥 What Happens Internally?

MongoDB:

Locks documents involved

Keeps changes temporary

Commits only if all succeed

Otherwise rolls back

⚠️ Important Requirements

Transactions work only on:

Replica Set

Sharded Cluster

❌ Not supported on standalone server (without replica set)

Even for local development, start MongoDB as replica set.

🔐 ACID Properties


| Property    | Meaning                     |
| ----------- | --------------------------- |
| Atomicity   | All or nothing              |
| Consistency | Data remains valid          |
| Isolation   | No dirty reads              |
| Durability  | Committed data is permanent |

🚀 Real Backend Use Cases
1️⃣ Wallet System

Debit + credit

2️⃣ Order System

Create order + reduce stock

3️⃣ Login System (Your Case 🔥)

Insert login record + insert outbox event

Instead of dual write problem:

users collection
outbox collection


Use one transaction.

🔥 Advanced Example (Login + Outbox)
await session.withTransaction(async () => {

  await Users.insertOne(
    { email: "a@gmail.com", lastLogin: new Date() },
    { session }
  );

  await Outbox.insertOne(
    { type: "LOGIN_NOTIFICATION", status: "pending" },
    { session }
  );

});


Now both succeed together.

⚠️ Performance Warning

Transactions:

Slower than single writes

Hold locks longer

Use more memory

Do NOT use transaction for:

Simple single document update

High-frequency counters

MongoDB already guarantees atomicity per document.

🎯 Interview Important Point

MongoDB supports:

Multi-document transactions (since 4.0)

Cross-shard transactions (since 4.2)

But you should say:

"I avoid transactions in high-throughput systems unless strictly necessary, because they reduce performance and increase lock time."

🔥 That is senior-level answer.

🔥 Transactions vs Atomic Update



| Feature            | updateOne | Transaction |
| ------------------ | --------- | ----------- |
| Single document    | ✅ Atomic  | Not needed  |
| Multiple documents | ❌         | ✅           |
| Performance        | Fast      | Slower      |
| Use case           | Counters  | Financial   |



