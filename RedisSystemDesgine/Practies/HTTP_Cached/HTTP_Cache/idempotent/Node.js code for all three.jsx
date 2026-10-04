Nice — this is pure system-design + Node.js interview gold 💎
I’ll give you clean, minimal Node.js code for all three with real explanations.

1️⃣ Idempotency (prevent duplicate requests)
Use case

Payment / order API → client retries same request

Idea

Same Idempotency-Key → process only once

Example (Express + MongoDB / Redis-like logic)
import express from "express";
const app = express();

app.use(express.json());

// fake in-memory store (use Redis / DB in real apps)
const idempotencyStore = new Map();

app.post("/pay", async (req, res) => {
  const key = req.headers["idempotency-key"];
  if (!key) return res.status(400).json({ error: "Missing key" });

  // already processed
  if (idempotencyStore.has(key)) {
    return res.json(idempotencyStore.get(key));
  }

  // process payment
  const result = { status: "SUCCESS", paymentId: Date.now() };

  // store response
  idempotencyStore.set(key, result);

  res.status(201).json(result);
});

Why interviewer likes this

✔ Safe retries
✔ No duplicate payment
✔ Simple & scalable

2️⃣ Locking (prevent race conditions)
Use case

Bank balance / inventory update

Idea

Only one request can update resource at a time

Example: Redis-style lock (simplified)
const locks = new Set();

async function acquireLock(key) {
  if (locks.has(key)) return false;
  locks.add(key);
  return true;
}

function releaseLock(key) {
  locks.delete(key);
}

app.post("/withdraw", async (req, res) => {
  const userId = req.body.userId;
  const lockKey = `user:${userId}`;

  if (!(await acquireLock(lockKey))) {
    return res.status(429).json({ error: "Try again later" });
  }

  try {
    // critical section
    console.log("Updating balance...");
    res.json({ status: "Withdraw successful" });
  } finally {
    releaseLock(lockKey);
  }
});

Why locking is used

✔ Prevents double balance update
✔ Solves concurrency issues

⚠️ Downside: waiting, deadlock risk

3️⃣ Queue (async + load handling)
Use case

Email, notification, order processing

Idea

Don’t process now → push to queue

Simple Queue (in-memory example)
const queue = [];

function processQueue() {
  if (queue.length === 0) return;

  const job = queue.shift();
  console.log("Processing job:", job);

  setTimeout(processQueue, 1000); // simulate async work
}

app.post("/order", (req, res) => {
  queue.push(req.body);
  processQueue();

  res.status(202).json({ message: "Order queued" });
});

Why queues are powerful

✔ Handles traffic spikes
✔ Async processing
✔ Scales well (Kafka, RabbitMQ)

🔥 REAL INTERVIEW COMPARISON (with code meaning)


| Problem           | Solution    | Code above  |
| ----------------- | ----------- | ----------- |
| Duplicate retries | Idempotency | `/pay`      |
| Race condition    | Locking     | `/withdraw` |
| Heavy async work  | Queue       | `/order`    |


🧠 Interview killer explanation

“Idempotency avoids duplicate effects, locking avoids concurrent conflicts, and queues help scale by processing work asynchronously. In real systems, we often combine all three.”

💡 Real-world combo (important!)
Payment system

Idempotency → avoid double charge

Locking → avoid balance race

Queue → async settlement & email