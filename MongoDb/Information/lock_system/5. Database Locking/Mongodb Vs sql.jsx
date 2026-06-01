How to Use in Code?

You normally don't manually create locks — database does it.

But you trigger locks using queries.

Example 1: Row Lock (SQL)
BEGIN;

SELECT * FROM accounts
WHERE id = 1
FOR UPDATE;

UPDATE accounts
SET balance = balance - 500
WHERE id = 1;

COMMIT;
What happens:
FOR UPDATE → locks the row

Other requests must wait.

Example 2: MongoDB Atomic Update
await Wallet.updateOne(
  { _id: userId },
  { $inc: { balance: -500 } }
);

MongoDB ensures:

Update is atomic (safe)

No race condition.

Example 3: MongoDB Transaction
const session = await mongoose.startSession();

session.startTransaction();

await Wallet.updateOne(
  { _id: id },
  { $inc: { balance: -500 } },
  { session }
);

await session.commitTransaction();

Ensures consistency.