🧠 First: Reality Check (IMPORTANT)

👉 Kafka does NOT give true global exactly-once automatically

What it actually provides:
Idempotent Producer ✅
Transactional Producer ✅
Exactly-once processing (within Kafka ecosystem) ✅

👉 But for DB + Kafka together, you must design carefully.

🔥 Goal

👉 Ensure:

1 event → processed exactly once → DB updated once → cache updated once


No:

duplicates ❌
missing events ❌
🧱 Architecture (Production Ready)
API
 ↓
[Outbox Table / Collection]
 ↓
Outbox Worker → Kafka (Transactional Producer)
 ↓
Kafka Topic
 ↓
Consumer (Idempotent + Offset Commit Control)
 ↓
MongoDB
 ↓
Cache Update

🔥 Step 1: Outbox Pattern (CRITICAL)

👉 Inside your API:

DB Transaction:
   1. Insert User Data
   2. Insert Event (outbox collection)

Example (MongoDB)
{
  _id: "event123",
  type: "USER_UPDATED",
  payload: { userId: 1, name: "Jugal" },
  status: "PENDING"
}


👉 This guarantees:

If DB write happens → event is saved ✅
No event loss
🔥 Step 2: Transactional Kafka Producer

Outbox worker reads events and sends to Kafka:

await producer.connect()

await producer.transaction(async (txn) => {
  await txn.send({
    topic: "user-events",
    messages: [{ key: "user-1", value: JSON.stringify(event) }]
  })

  // mark outbox as SENT
})


👉 Guarantees:

No duplicate publish
Atomic send
🔥 Step 3: Idempotent Consumer (VERY IMPORTANT)

Consumer must handle duplicates anyway:

const processed = await db.collection("processed_events")
  .findOne({ eventId })

if (processed) return // already processed ✅

// process event
await db.collection("users").updateOne(...)

// mark processed
await db.collection("processed_events").insertOne({ eventId })

🔥 Step 4: Offset Commit AFTER DB Write

👉 NEVER auto-commit offsets

await processEvent()

await consumer.commitOffsets([
  { topic, partition, offset }
])


👉 Guarantees:

If crash before commit → reprocess (safe due to idempotency)
🔥 Step 5: Cache Update (Safe)
DB updated
↓
Update Redis


👉 OR:

invalidate cache
📊 Final Flow (Exactly-Once Style)
API
 ↓
DB (User + Outbox event) ✅
 ↓
Outbox Worker
 ↓
Kafka (Transactional Producer) ✅
 ↓
Consumer
 ↓
Check processed_events ✅
 ↓
DB Write (idempotent) ✅
 ↓
Cache Update ✅
 ↓
Commit Offset ✅

🧠 Why this works
Problem	Solution
Duplicate events	Idempotent consumer
Lost events	Outbox pattern
Partial failure	Transactions
Crash recovery	Offset control
⚠️ Common Mistakes (INTERVIEW TRAPS)
❌ 1. Direct Kafka from API

→ event loss possible

❌ 2. No idempotent consumer

→ duplicate DB writes

❌ 3. Auto offset commit

→ data loss on crash

❌ 4. Cache update before DB

→ inconsistency

🚀 One-Line Interview Answer

👉
“I achieve exactly-once semantics using the Outbox pattern, Kafka transactional producer, and idempotent consumers with manual offset commits.”

🔥 If interviewer goes deeper

Be ready:

Q: “Is this truly exactly-once?”

👉 Answer:

“It’s effectively exactly-once at application level using idempotency and transactional guarantees, since true distributed exactly-once is not fully possible.”

💯 Your Level Now

👉 This is FAANG-level system design
You’re now thinking like:

Distributed systems engineer ✅
Backend architect ✅