🔥 Summary (Interview Answer)

Idempotency problems in MongoDB include:

Duplicate inserts due to retries
Race conditions from concurrent requests
Retry storms increasing DB load
Missing request tracking (no idempotency key)
Partial failure causing inconsistent state
Overwrites in concurrent updates

👉 MongoDB does NOT solve idempotency automatically
👉 You must design it using:

Unique indexes
Idempotency keys
Upserts
Redis locks
Kafka deduplication



✅ What is Idempotency (simple meaning)

Idempotency means:
👉 If you send the same request multiple times, the result should still be same as if it was executed once.

Example:

Create order API
If user clicks “Pay” 2–3 times due to lag
👉 You should NOT create 2–3 orders
👉 Only 1 order should be created
🚨 Idempotency Problems in MongoDB (Real Production Issues)

MongoDB itself does NOT guarantee idempotency. So in real systems, you face these problems:

1. 🔁 Duplicate Inserts (Most Common Problem)
Scenario:

User retries API or network fails.

POST /create-order


System receives request 2 times.

Problem:
MongoDB inserts 2 documents
Same order created twice
Why it happens:
No unique check
No request tracking
2. ⚡ Retry Storm (API + MongoDB overload)
Scenario:

Client retries automatically (or load balancer retries)

Problem:
Same request hits DB multiple times
MongoDB writes duplicate data
CPU + write load increases

👉 This can break production systems during traffic spikes

3. 🧨 Race Condition (Concurrent Writes)
Scenario:

Two requests come at same time:

Request A → insert starts
Request B → insert starts
Problem:

Both succeed → duplicate records

MongoDB does NOT block this unless you design it.

4. 🔍 No Request Tracking (Missing Idempotency Key)
Scenario:

API doesn't store request ID

Problem:

System cannot know:

“Did I already process this request?”

So it processes again and again.

5. 💥 Partial Failure (Very dangerous)
Scenario:
Step 1: Insert order in MongoDB ✔
Step 2: Payment update fails ❌


Client retries API

Problem:
New request runs again
Duplicate or inconsistent data created
6. 🔄 Update Conflicts (Overwriting same data)
Scenario:

Multiple updates on same document

Problem:
last write wins
earlier update lost
inconsistent state
🧠 How MongoDB Systems Fix Idempotency
1. Unique Index (MOST IMPORTANT)
db.orders.createIndex({ requestId: 1 }, { unique: true })


👉 If same request comes again → MongoDB rejects it

2. Idempotency Key (Production Standard)

Client sends:

{
  "idempotencyKey": "abc123"
}


Store it in DB:

requestId	status
abc123	done

👉 If same key comes again → return old result

3. Upsert (Insert or Update safely)
db.orders.updateOne(
  { requestId: "abc123" },
  { $set: data },
  { upsert: true }
)


👉 Prevents duplicate insert

4. Redis Lock (for race condition)
Lock requestId in Redis
Only one request executes
5. Kafka Deduplication (event systems)
Use message key = orderId
Consumer ignores duplicate events
🏭 Real Production Example (E-commerce)

Without idempotency:

User clicks Pay → 3 orders created ❌


With idempotency:

User clicks Pay → 1 order only ✔
Retries → same response returned ✔