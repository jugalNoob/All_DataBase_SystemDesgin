A locking system is a way to control access to shared 
resources so that multiple processes/threads/services
 don’t break data by modifying it at the same time.


🧠 Simple Meaning

👉 Lock = “Only one can enter at a time”

If one process is using a resource, others must wait until it’s free.

🔒 Basic Example

Without lock ❌

Balance = 100

User A withdraws 50
User B withdraws 50

Final balance = ❌ wrong (race condition)


With lock ✅

Lock acquired
A withdraws → balance = 50
Lock released

Lock acquired
B withdraws → balance = 0
Lock released

⚙️ Types of Locks
1. Mutex (Exclusive Lock)

👉 Only ONE process allowed

Thread A → LOCK → use → UNLOCK
Thread B → waits

2. Read-Write Lock

👉 Many readers, one writer

Multiple reads allowed
Write blocks everything
3. Distributed Lock

👉 Used across servers

Multiple services coordinate using a central system like:
Redis
Apache ZooKeeper
💻 Node.js Example (Simple Lock)
let locked = false;

async function criticalSection() {
  while (locked) {
    await new Promise(r => setTimeout(r, 10));
  }

  locked = true;

  console.log("Using resource...");
  await new Promise(r => setTimeout(r, 1000));

  locked = false;
}

🚀 Distributed Lock (Real Project)

Using Redis:

import Redis from "ioredis";
const redis = new Redis();

async function acquireLock(key) {
  const result = await redis.set(key, "locked", "NX", "PX", 5000);
  return result === "OK";
}

async function releaseLock(key) {
  await redis.del(key);
}


👉 NX = only set if not exists
👉 PX = expiry (avoid deadlock)

📊 Where Locking is Used


1. Databases
Row-level locking in PostgreSQL
Prevents conflicting updates


2. Caching Systems
Prevent duplicate processing
Example: only one worker processes a job


3. Microservices
Prevent duplicate payments

Prevent double API execution



4. Queues / Workers
Ensure only one worker handles a job



⚠️ Problems with Locks
❌ Deadlock

Processes waiting forever (you just learned this)

❌ Performance slowdown

Too many locks = system becomes slow

❌ Starvation

One process never gets the lock

🔥 Best Practices (Real Engineering)

✔ Keep lock time short
✔ Always use timeout (TTL)
✔ Avoid nested locks
✔ Use idempotency instead of locks when possible
✔ Prefer optimistic locking when possible


🧠 Advanced Types
Optimistic Locking
No lock initially
Check version before update
Pessimistic Locking
Lock first, then update
💡 Real Architecture (Your Level)
API → Redis Lock → DB Update → Release Lock


Example:

Payment system
Order processing
Inventory management
🎯 Interview One-Liner

A locking system is a mechanism used to control concurrent access to shared resources, ensuring data consistency by allowing only one or limited processes to access a resource at a time.

🚀 Real Insight (Important)

Modern systems try to avoid locks by using:

Event-driven systems (Kafka)
Idempotency keys
Versioning
CRDTs

Locks are powerful—but dangerous if misused