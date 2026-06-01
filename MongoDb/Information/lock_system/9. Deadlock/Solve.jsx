This is a very common banking + interview deadlock scenario. Let’s make it very simple.

Problem: Two Transfers Waiting Forever (Deadlock)

Suppose we have:

Account A
Account B

Two transactions:

Transaction 1
Transfer A → B
Transaction 2
Transfer B → A
Step-by-step Deadlock
Step 1
T1 locks Account A
T2 locks Account B
Step 2

Now both try to lock the second account:

T1 wants B → WAIT (B is locked by T2)
T2 wants A → WAIT (A is locked by T1)
Result
T1 waits for T2
T2 waits for T1
FOREVER → DEADLOCK

System stuck ❌

How to Solve Deadlock (VERY IMPORTANT)
✅ Solution 1: Lock Ordering (BEST PRACTICE)

Always lock in same order.

Example rule:

Always lock smaller account ID first
Then bigger account ID
Now both transactions do:
T1 (A → B)
lock(A) → lock(B)
T2 (B → A)

Instead of reverse order, system forces:

lock(A) → lock(B)

So:

T1 → locks A
T2 → waits for A

No circular wait → no deadlock.

Result
T1 executes first
T2 waits
Then T2 executes

✔ Safe
✔ No deadlock

Solution 2: Timeout (Practical in systems)

If waiting too long:

If lock not acquired in 5 seconds → cancel transaction

Then retry.

Solution 3: Retry with Backoff
T2 fails → wait random time → retry

This reduces collision.

Solution 4: Database Handles It Automatically

Databases like:

MySQL
PostgreSQL

can detect deadlock and:

Kill one transaction automatically

Then retry.

Best Real-World Solution (Used in Companies)

For money transfer systems:

✔ Lock ordering (must)
✔ Transaction rollback (must)
✔ Retry logic (optional)
✔ DB deadlock detection (backup)
Simple Interview Answer

Deadlock in transfer systems happens when two transactions lock resources in opposite order and wait for each other. We solve it by enforcing a consistent locking order (like always locking smaller account ID first), using timeouts, retries, or relying on database deadlock detection.

One-Line Memory Trick
Deadlock fix = "Always lock in same order"

If you want next step, I can explain:

👉 MVCC (this is what makes databases fast + avoids many locks)