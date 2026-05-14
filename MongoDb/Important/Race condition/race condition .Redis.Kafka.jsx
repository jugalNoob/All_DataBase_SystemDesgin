Let’s build a realistic scenario from your stack (Node.js + Redis + Apache Kafka) where a race condition actually happens in production, not just theory.

🚀 Scenario: Order Processing System
🎯 Goal

User clicks “Buy” → system should:

Deduct inventory
Create order
Send event to Kafka
❌ WRONG DESIGN (Race Condition)
🔥 Problem: Two requests hit at same time
User clicks twice
OR
Two servers process same request

💻 Node.js API (Buggy)
import Redis from "ioredis";
const redis = new Redis();

async function createOrder(req, res) {
  const productId = req.body.productId;

  // 1. Read stock from Redis
  let stock = await redis.get(`stock:${productId}`);
  stock = parseInt(stock);

  if (stock <= 0) {
    return res.send("Out of stock");
  }

  // ❌ RACE CONDITION HERE
  // Two requests read same stock value

  // 2. Reduce stock
  await redis.set(`stock:${productId}`, stock - 1);

  // 3. Send event to Kafka
  await sendToKafka({
    productId,
    status: "ORDER_CREATED"
  });

  res.send("Order created");
}

💥 What Goes Wrong
Initial state:
stock = 1

Two requests arrive at same time:
Request A → reads stock = 1
Request B → reads stock = 1


Both pass check:

A sets stock = 0
B sets stock = 0  ❌ (should be -1 or blocked)


👉 Overselling happens

📊 Timeline
Time →
A: read(1) ----------- write(0)
B: read(1) ----------- write(0)

Final stock = 0 ❌ (but 2 orders created)

🚨 Kafka Makes It Worse

Events sent:

ORDER_CREATED
ORDER_CREATED


👉 Downstream systems think:

2 orders valid
Payment processed twice
✅ FIX 1: Redis Atomic Operation (Best)
async function createOrder(req, res) {
  const productId = req.body.productId;

  // Atomic decrement
  const stock = await redis.decr(`stock:${productId}`);

  if (stock < 0) {
    // rollback
    await redis.incr(`stock:${productId}`);
    return res.send("Out of stock");
  }

  await sendToKafka({
    productId,
    status: "ORDER_CREATED"
  });

  res.send("Order created safely");
}


👉 DECR is atomic → no race condition

✅ FIX 2: Redis Lock (Safer but slower)
const lockKey = `lock:product:${productId}`;

const lock = await redis.set(lockKey, "1", "NX", "PX", 3000);

if (!lock) {
  return res.send("Try again");
}

// critical section
let stock = await redis.get(`stock:${productId}`);
stock = parseInt(stock);

if (stock <= 0) {
  await redis.del(lockKey);
  return res.send("Out of stock");
}

await redis.set(`stock:${productId}`, stock - 1);

await redis.del(lockKey);

✅ FIX 3: Kafka-Based Queue (Scalable)
API → Kafka → Single Consumer → Update stock


👉 Only ONE consumer processes:

No race condition
Strong consistency
🧠 Production Architecture (Correct)
Client
   ↓
Node.js API
   ↓
Redis (atomic ops / lock)
   ↓
Kafka (event)
   ↓
Consumer (DB update)

🔥 Key Learning



| Problem          | Solution    |
| ---------------- | ----------- |
| Race condition   | Atomic ops  |
| Distributed race | Redis lock  |
| High scale       | Kafka queue |



🎯 Interview Answer

In a Node.js + Redis + Kafka system, a race condition can occur when multiple API requests read and update shared data like inventory simultaneously. This can lead to inconsistencies such as overselling. It is solved using atomic operations like Redis DECR, distributed locks, or serial processing via Kafka consumers.

💡 Real Insight (Senior Level)
Avoid locks if possible → use atomic ops
Use Kafka when:
high concurrency
strict ordering needed
🚀 If you want next level