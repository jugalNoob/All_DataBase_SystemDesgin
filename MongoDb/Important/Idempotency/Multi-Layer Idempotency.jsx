duplication

🧠 6. Multi-Layer Idempotency (IMPORTANT)


| Layer | Protection   |
| ----- | ------------ |
| API   | Redis key    |
| DB    | Unique index |
| Kafka | Message key  |
| Queue | BullMQ jobId |




You’re asking for the real production pattern now:
idempotency across MongoDB + Redis + Kafka + BullMQ—with retries and failure handling.

Let’s build a clean, practical system design + code patterns you can actually use.

🧠 1. What “Idempotency” means (in this context)

👉 If the same request is processed multiple times, the result should be the same (no duplicates, no double charge, no double order).

🚀 2. Real System Architecture
Client (idempotency-key)
        ↓
Node.js API
        ↓
Redis (idempotency check)
        ↓
MongoDB (persistent state)
        ↓
Kafka (event stream)
        ↓
BullMQ (background jobs)

🔥 3. Flow (Step-by-step)
Step 1: Client sends request
POST /order
Headers:
  Idempotency-Key: abc123

Step 2: API checks Redis
const key = `idem:${idempotencyKey}`;
const exists = await redis.get(key);

if (exists) {
  return JSON.parse(exists); // return same response
}

Step 3: Acquire lock (avoid race)
const lock = await redis.set(
  `lock:${idempotencyKey}`,
  "1",
  "NX",
  "PX",
  5000
);

if (!lock) {
  throw new Error("Duplicate request in progress");
}

Step 4: Process + Save in MongoDB

Using MongoDB

const order = await Order.create({
  userId,
  productId,
  idempotencyKey
});


👉 Add unique index:

db.orders.createIndex({ idempotencyKey: 1 }, { unique: true });

Step 5: Store response in Redis
await redis.set(
  key,
  JSON.stringify(order),
  "EX",
  3600 // cache for 1 hour
);

Step 6: Send event to Kafka

Using Apache Kafka

await kafkaProducer.send({
  topic: "orders",
  messages: [{
    key: idempotencyKey,
    value: JSON.stringify(order)
  }]
});


👉 Kafka key = idempotency key → ensures ordering

Step 7: Background Processing (BullMQ)

Using BullMQ + Redis

import { Queue } from "bullmq";

const queue = new Queue("order-processing");

await queue.add(
  "process-order",
  { orderId: order._id },
  {
    jobId: idempotencyKey, // 🔥 idempotent job
    attempts: 5,
    backoff: { type: "exponential", delay: 1000 }
  }
);


👉 jobId ensures:

Same job won’t run twice
🔁 4. Retry Handling (VERY IMPORTANT)
In BullMQ
{
  attempts: 5,
  backoff: {
    type: "exponential",
    delay: 1000
  }
}


👉 Retry after:

1s → 2s → 4s → 8s → ...

In Kafka Consumer
consumer.run({
  eachMessage: async ({ message }) => {
    try {
      await process(message);
    } catch (err) {
      throw err; // Kafka will retry
    }
  }
});

⚠️ 5. Failure Handling
Case 1: API crashes after DB write

👉 Redis cache missing
👉 Next request hits DB unique index → safe

Case 2: Kafka send fails

👉 Retry send OR store in outbox table

Case 3: Worker crashes

👉 BullMQ retries automatically

Case 4: Duplicate request

👉 Redis + MongoDB unique index prevents duplication

🧠 6. Multi-Layer Idempotency (IMPORTANT)
Layer	Protection
API	Redis key
DB	Unique index
Kafka	Message key
Queue	BullMQ jobId

👉 This is defense in depth

🔥 7. Production-Level Pattern (FAANG style)
Idempotency Key Flow:

Client → API
        → Redis (fast check)
        → MongoDB (source of truth)
        → Kafka (event)
        → BullMQ (async jobs)

💡 8. Why this works
Redis → fast duplicate detection
MongoDB → strong consistency
Kafka → ordered events
BullMQ → retry + async processing
⚡ 9. Common Mistakes

❌ Only Redis (data loss risk)
❌ No DB unique index
❌ No retry strategy
❌ No idempotency key
❌ Unlock without ownership

🎯 Interview One-Liner

Idempotency in distributed systems is implemented using a combination of Redis for fast duplicate detection, MongoDB unique constraints for persistence, Kafka message keys for ordering, and BullMQ job IDs for deduplicated background processing, along with retries and backoff strategies.

🚀 If you want next level