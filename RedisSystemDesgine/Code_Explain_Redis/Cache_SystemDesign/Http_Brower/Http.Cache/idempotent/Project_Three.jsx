⏱️ When to use what in a Payment System

Think in TIME order of a request.

🟢 STEP 1: Client sends payment request
(Time: 0 ms)

User clicks Pay ₹500
Network is slow → user clicks again
Mobile retries automatically

👉 BEST TOOL: Idempotency

WHY

Same request may arrive multiple times

We must charge only once

What happens

Client sends Idempotency-Key

Server checks:

If key exists → return old result

If not → continue

📌 This happens FIRST
📌 Before touching money

🟡 STEP 2: Money / balance update
(Time: few ms later)

Now server is sure:
✔ This payment is new
✔ Not a duplicate

But…
Two requests might still try to update the same balance at the same time.

👉 BEST TOOL: Locking

WHY

Prevent race condition

Prevent double deduction

What happens

Lock user/account

Update balance safely

Release lock

📌 Lock only for short time
📌 Only around critical section

🔵 STEP 3: Post-payment work
(Time: after payment success)

Payment is done, but now we need to:

Send email

Send SMS

Generate invoice

Notify admin

Update analytics

❌ These should NOT block payment response

👉 BEST TOOL: Queue

WHY

These tasks are slow

Not critical for user response

Can be retried later

What happens

Push event to queue

Worker processes in background

📌 User gets fast response
📌 System stays scalable

🧠 Timeline View (interview-friendly)
Client
  ↓
[ Idempotency Check ]   ← avoid duplicate payment
  ↓
[ Lock Balance ]        ← avoid race condition
  ↓
[ Deduct Money ]
  ↓
[ Release Lock ]
  ↓
[ Push to Queue ]       ← async email, invoice
  ↓
Response to User

🎯 One-line answer (MEMORIZE THIS)

“In a payment system, idempotency is applied at request entry to avoid duplicate charges, locking is used during balance updates to prevent race conditions, and queues are used after payment completion for async tasks like email and settlement.”

🚫 Common Interview Mistakes (avoid!)

❌ Using lock for whole payment flow
❌ Sending email before payment success
❌ No idempotency on POST /pay
❌ Doing heavy work synchronously

🏆 Real companies do this

Stripe → Idempotency keys

Banks → Account locks / versioning

Amazon → Event queues