Response 2

Yes, but it depends on what operation is happening.

Many beginners think:

"If one request reads data from MongoDB, all other requests must wait."

That's not true.

Case 1: Multiple Reads

Suppose:

Request A → Read User
Request B → Read User
Request C → Read User

MongoDB allows all of them.

A → Read ✓
B → Read ✓
C → Read ✓

Nobody waits.

This is why reads are fast.

Case 2: Read + Write

Suppose:

Request A → Read User
Request B → Update User

Modern databases (including MongoDB's storage engine, WiredTiger) use concurrency control so readers generally do not block writers and writers generally do not block readers for ordinary operations.

Think:

Reader → Can read old version
Writer → Creates new version

This is related to MVCC-like behavior and snapshot isolation concepts.

Case 3: Two Writes to Same Data

Example:

Request A → Update Wallet
Request B → Update Wallet

Now MongoDB must ensure data consistency.

Example:

{
  "balance": 1000
}

Request A:

Withdraw 500

Request B:

Withdraw 700

Without proper concurrency control:

A reads 1000
B reads 1000

A writes 500
B writes 300

Race condition.

How MongoDB Handles This

MongoDB uses document-level locking internally.

Imagine:

User Wallet Document

While one write operation is modifying that document:

Request A → Updating

another conflicting write may need to wait or be retried internally.

Conceptually:

A → Update Wallet
B → Wait / Retry

so the document doesn't become corrupted.

Real Backend Example

Wallet:

{
  "userId": 1,
  "balance": 1000
}

User clicks twice:

Withdraw 500
Withdraw 500

If you write your code like:

const user = await Wallet.findById(id);

user.balance -= 500;

await user.save();

you can still get race-condition problems because:

Request A reads 1000
Request B reads 1000

before either save occurs.

Better Approach

Use an atomic update:

await Wallet.updateOne(
  { _id: id },
  { $inc: { balance: -500 } }
);

MongoDB performs the update atomically.

1000
 ↓
500
 ↓
0

No lost update.

Interview Answer

If an interviewer asks:

If one request gets data from MongoDB, do other requests wait?

A good answer is:

Multiple read requests do not normally wait. MongoDB allows concurrent reads. For writes, MongoDB uses document-level concurrency control to keep data consistent. Conflicting writes on the same document may be serialized internally, and for business-critical operations we often use atomic updates or transactions to avoid race conditions.

This distinction is important:

Read + Read  → Usually no waiting

Read + Write → Usually can run concurrently

Write + Write on same data → Need concurrency control