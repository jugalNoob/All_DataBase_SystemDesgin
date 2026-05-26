1️⃣ Race Condition
Meaning

Multiple operations access same data simultaneously causing wrong result.

Real Life Example
Only 1 movie ticket left

Two users click BUY same time.

Without locking:

User A buys
User B buys

Both get same seat ❌
Race Condition Flow
User A reads stock = 1
User B reads stock = 1

A decreases stock → 0
B decreases stock → 0

Two sales happened ❌
Solution

Use:

locking
transactions
atomic operations