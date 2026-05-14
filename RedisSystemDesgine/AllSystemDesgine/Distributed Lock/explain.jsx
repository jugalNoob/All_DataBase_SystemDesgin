🔹 What is a Distributed Lock?

👉 A distributed lock ensures that in a distributed system (multiple servers)
only one process can access a critical resource at a time.

🧠 Why We Need It?

Imagine:

5 Node.js servers running (cluster / microservices)

All receive request for same key

Cache expired ❌

👉 Without lock:

5 servers → 5 DB calls 💥


👉 With lock:

Only 1 server → DB ✅
Others → wait ⏳

🔹 Redis Command: SET NX EX

This is the core of distributed lock

SET lock:key value NX EX 5

🔍 Meaning:

| Part | Meaning                               |
| ---- | ------------------------------------- |
| SET  | Set key in Redis                      |
| NX   | Only set if NOT exists (lock if free) |
| EX 5 | Expire in 5 seconds (auto release)    |


🔑 Simple Meaning

👉 “Create lock only if no one else has it, and auto-delete after 5 seconds”

🔄 Flow (Step-by-Step)
1️⃣ Try to acquire lock
let lock = await redis.set("lock:user:1", "abc", "NX", "EX", 5)


If success → ✅ you got lock

If fail → ❌ someone else has lock

2️⃣ If lock acquired
let data = await db.getUser(1)
await redis.set("user:1", JSON.stringify(data))
await redis.del("lock:user:1")

3️⃣ If lock NOT acquired
await sleep(100)
return retry()

⚠️ Why EX is IMPORTANT?

👉 Prevents deadlock

Example:

Server crashes after taking lock 💥

Lock remains forever ❌

👉 EX 5 ensures:

Lock auto-expires after 5 seconds ✅

🔐 Why “Distributed”?

Because:

Lock is stored in Redis (shared)

All servers use same lock

👉 Works across:

Multiple Node.js instances

Microservices

Containers

🧠 Real-Life Analogy

🚪 One key for a room:

Only one person can enter

Others wait outside

If person forgets → door auto-unlocks after 5 min

⚠️ Important Interview Points

👉 Always mention:

Use unique value (not just "1")

Delete lock only if value matches

🔥 Safer Version (Production Idea)
const lockValue = Date.now()

let lock = await redis.set("lock:key", lockValue, "NX", "EX", 5)

if (lock) {
  try {
    let data = await db.get()
    await redis.set("key", data)
  } finally {
    // release lock safely
    await redis.del("lock:key")
  }
}

🔥 One-Line Interview Answer

👉 “Redis distributed lock uses SET NX EX to ensure only one process acquires a lock across distributed systems, preventing concurrent access to shared resources.”

🚀 Pro Level (Next Step)

Real systems improve this using:

👉 Redlock Algorithm (multi-Redis nodes, fault tolerant)