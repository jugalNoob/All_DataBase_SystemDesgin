Great 👍 Let’s explain the interview question:

Why are MongoDB transactions slower than normal writes?

Understanding this helps in backend interviews.

1️⃣ Normal Write (Fast)

Example:

await User.create({ email: "test@gmail.com" })


Flow:

Client
  │
MongoDB
  │
Write Data
  │
Done


Only one operation.

So it is very fast.

2️⃣ Transaction Write (Slower)

Example:

const session = await mongoose.startSession();
session.startTransaction();


Flow:

Start Session
      │
Start Transaction
      │
Track Operations
      │
Commit Transaction
      │
End Session


MongoDB must:

1️⃣ Track operations
2️⃣ Lock documents
3️⃣ Maintain rollback data
4️⃣ Ensure consistency

So it takes more work.

3️⃣ Internal Work MongoDB Does

During transaction MongoDB keeps:

Transaction log
Undo information
Session state
Document locks


This extra work causes latency.

4️⃣ Example Comparison

Normal insert:

Insert User
Time ≈ 2ms


Transaction:

Start session
Start transaction
Insert user
Commit
End session

Time ≈ 10ms


Transaction can be 3–5x slower.

5️⃣ When You SHOULD Use Transactions

Use transactions when data must stay correct.

Examples:

1️⃣ Wallet transfer
A → B money transfer

2️⃣ Order + Payment
Create order
Update inventory
Save payment

3️⃣ Banking systems

Financial systems must be atomic.

Companies like:

Stripe

PayPal

Amazon

use strong transactional guarantees for payments.

6️⃣ When You SHOULD NOT Use Transactions

Avoid transactions for:

Logs
Analytics
Search indexes
Caching


Example:

Save user log


No need for transaction.

7️⃣ Interview Best Answer

If interviewer asks:

Why are transactions slower?

Good answer:

Transactions are slower because MongoDB must maintain session state,
track multiple operations, lock documents, and support rollback.
Normal writes only perform a single operation.

8️⃣ Senior Backend Tip

High-scale systems avoid large transactions.

Instead they use:

Event-driven systems
Outbox pattern
Kafka messaging


Tools often used:

Apache Kafka

Redis

MongoDB

✅ Golden rule

Normal write → Fast
Transaction → Safe but slower


If you want, I can also show 3 very common MongoDB transaction interview problems:

1️⃣ Wallet double spending problem
2️⃣ Inventory race condition in e-commerce
3️⃣ Payment system design used by big companies

These are very frequently asked in backend interviews.