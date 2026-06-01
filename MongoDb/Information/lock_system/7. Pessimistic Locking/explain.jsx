7. Pessimistic Locking (Easy English)

Pessimistic Locking means:

“We assume conflict WILL happen, so we lock the data first before using it.”

Simple Idea
Optimistic → No lock, check later
Pessimistic → Lock first, then work
Real Life Example (Banking)

Account balance:

₹1000

Two requests:

User A → Withdraw ₹500
User B → Withdraw ₹700
Step 1: A gets lock first
A → LOCK account

Now B cannot touch it:

B → WAIT
Step 2: A completes work
1000 - 500 = 500
Save 500
Unlock
Step 3: B gets access
B → LOCK account
Read 500
Try -700 → not enough balance
Reject
Unlock
Final Result
Correct balance = 500

No race condition.

Simple Flow
Acquire Lock
   ↓
Read Data
   ↓
Update Data
   ↓
Release Lock
Why called “Pessimistic”?

Because it assumes:

Conflicts WILL happen

So it locks everything early.

Where Pessimistic Locking is Used?
1. Banking System
Withdraw money
Transfer money

Must be 100% safe.

2. Payment System
Avoid double payment
3. Stock Trading
Buy/Sell shares

Prices change fast → strict control needed.

4. Inventory System
Only 1 product left
Two users try to buy

Lock prevents overselling.

SQL Example
BEGIN;

SELECT * FROM accounts
WHERE id = 1
FOR UPDATE;

UPDATE accounts
SET balance = balance - 500
WHERE id = 1;

COMMIT;
Meaning:
FOR UPDATE = LOCK row

Other requests must wait.

MongoDB Example (Less Common)

MongoDB does not use row locks like SQL, but you can simulate safe updates using:

await Wallet.findOneAndUpdate(
  { _id: id, balance: { $gte: 500 } },
  { $inc: { balance: -500 } }
);
Pessimistic vs Optimistic
Feature	Pessimistic	Optimistic
Lock	Before operation	No lock
Speed	Slower	Faster
Conflict handling	Prevents conflict	Detects conflict
Best for	Banking, payments	Social apps, profiles
Big Difference (Very Important)
Pessimistic
Lock first → then work
Optimistic
Work first → check later
When to Use Pessimistic Locking?

Use when:

Money involved
Data must be 100% correct
Conflicts are frequent
When NOT to Use?

Avoid when:

High traffic read systems
Social media feeds
Profile updates

Because it slows performance.

Real Backend Thinking


Interview Answer (Simple)

Pessimistic locking is a concurrency control technique where a resource is locked before performing any operation. Other transactions must wait until the lock is released. It is used in systems where conflicts are likely and data consistency is critical, such as banking, payments, and inventory systems.

One-Line Memory Trick
Pessimistic Lock = "Lock first, then think"
Optimistic Lock = "Think first, check later"

