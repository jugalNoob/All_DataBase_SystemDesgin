This is one of the hardest system design problems—because here you cannot tolerate 
duplicates or loss.


Unlike chat systems, payments require true  exactly-once effects 💰

Let’s design it step-by-step like a FAANG engineer.



🚀 1. Requirements
✅ Functional
Initiate payment
Deduct money from payer
Credit receiver
Track transaction status
Retry on failures


⚡ Non-Functional
No duplicate payments ❗
No money loss ❗
High availability
Strong consistency (not eventual)
🧠 2. Core Problem (VERY IMPORTANT)
User clicks "Pay"
Network retries / server crash





👉 Risk:

Double charge ❌
Partial transaction ❌
🔥 3. Key Idea (Golden Rule)

👉 You don’t achieve true exactly-once by messaging alone

👉 You achieve it using:

Idempotency + Transactions + State Machine

🏗️ 4. High-Level Architecture
Client
  ↓
API Gateway
  ↓
Payment Service
  ↓
-------------------------------
| DB (ACID - PostgreSQL)      |
| Redis (Idempotency)         |
| Kafka (Async events)        |
-------------------------------
  ↓
External Payment Gateway (Bank)

🔑 5. Payment State Machine (CRITICAL)

Every payment has states:

INIT → PROCESSING → SUCCESS
                    ↓
                  FAILED


👉 This prevents inconsistent states

🔥 6. Step-by-Step Flow (End-to-End)
🟢 Step 1: Client Sends Request
POST /pay
Idempotency-Key: abc123

🧠 Step 2: Idempotency Check

Store in:

Redis
idempotency:abc123 → response

Flow:
If key exists → return previous response
Else → continue

🟡 Step 3: Create Payment Record (DB)

👉 Use strong DB like:

PostgreSQL
Insert:
paymentId
userId
amount
status = INIT

🟠 Step 4: Start DB Transaction
BEGIN TRANSACTION

🔵 Step 5: Deduct Balance
UPDATE accounts
SET balance = balance - amount
WHERE userId = X

🟣 Step 6: Call External Payment Gateway

👉 (Bank / card network)

❗ Problem:
What if success but response lost?

🔴 Step 7: Update Status
status = SUCCESS / FAILED

🟢 Step 8: Commit Transaction
COMMIT


✔ Atomic guarantee

🔁 Step 9: Store Idempotency Response
idempotency:abc123 → SUCCESS

⚡ 7. Handling Failures (VERY IMPORTANT)
❌ Case 1: Server Crash After Deduction

👉 Solution:

DB transaction rollback
✔ No money lost
❌ Case 2: External API Timeout

👉 Dangerous case:

Payment might be processed OR not

✅ Solution:

👉 Use Reconciliation

Check payment status with bank

❌ Case 3: Duplicate Request

👉 User retries

✅ Solution:
Same idempotency key → same result

🔥 8. Double-Spending Protection
❌ Problem:
2 requests at same time

✅ Solution:
Option 1: Row-level locking
SELECT ... FOR UPDATE

Option 2: Versioning (Optimistic Lock)
version column

⚡ 9. Kafka Usage (Async Layer)

Use Apache Kafka for:

payment.success
payment.failed

Why async?

✔ Notifications
✔ Ledger updates
✔ Analytics

🧠 10. Ledger System (VERY IMPORTANT)

👉 Never rely on balance alone

👉 Maintain ledger entries:

debit entry
credit entry

Example:
User A: -100
User B: +100


✔ Audit-safe
✔ Recoverable

🔒 11. True Exactly-Once Strategy
Combine:
1. Idempotency key (Redis)
2. DB transaction (ACID)
3. Unique constraint (paymentId)
4. State machine


👉 This gives:

Exactly-once EFFECT (not just delivery)

🧨 12. Real Production Problem
❌ Duplicate charge bug

Cause:

Retry + no idempotency
✅ Fix:
Enforce idempotency key
Unique DB constraint
🚀 13. Final Architecture
Client
  ↓
API
  ↓
Payment Service
  ↓
---------------------------------
| PostgreSQL (ACID)             |
| Redis (Idempotency)           |
| Kafka (events)                |
---------------------------------
  ↓
Bank / External Gateway

🎯 14. Interview Killer Answers
👉 “How do you guarantee exactly-once?”

✔ Idempotency key
✔ DB transaction
✔ Unique constraints
✔ State machine

👉 “What about failures?”

✔ Retry safely
✔ Reconciliation with bank

👉 “Why not Kafka transactions?”

✔ Doesn’t cover external systems

💡 Final Insight (MOST IMPORTANT)

👉 In payments:

Exactly-once delivery is impossible


👉 But:

Exactly-once EFFECT is achievable
