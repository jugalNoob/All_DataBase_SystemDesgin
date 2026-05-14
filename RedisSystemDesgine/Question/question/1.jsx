🚀 CACHE SYSTEM DESIGN – INTERVIEW Q&A


🟢 Level 1 – Core Basics

❓ What is caching in system design?

Caching is storing frequently accessed 

data in a fast storage (like Redis) to reduce:


DB load

Latency

Cost


❓ What are different cache strategies?



✅ Cache Aside (Lazy Loading)

App checks cache → miss → fetch DB → update cache



✅ Write Through

Write to cache + DB together


🔥 2. Write-Through Cache
👉 Idea:

Data is written to cache AND DB at same time

⚡ Flow:
App → Cache
       ↓
Cache → DB

🧠 Key Point:
Write is synchronous
Cache always up-to-date
🧠 Example:

await db.save(data);
await cache.set('user:1', data);
✅ Advantages:

✔ Strong consistency
✔ No stale data

❌ Disadvantages:

❌ Slower writes (2 operations)

✅ Use Case:
Banking systems
Critical data






✅ Write Behind (Write Back)



Yes ✅ — you’re describing Write-Back Cache (also called Write-Behind Cache).
Let’s make it clear + correct + interview-ready.

🔥 1. Your Statement (Corrected)

👉 You said:

“cache behind work in cache first and after db store data”

✅ Correct meaning:

“In write-back (write-behind) caching, data is first written to the cache, and later asynchronously persisted to the database.”

⚡ 2. How It Works (Step-by-Step)
📌 Flow:
App → Cache (write)
       ↓
   Instant response 🚀
       ↓
Cache → DB (async, later)

🧠 Example
// Step 1: write to cache
await cache.set('user:1', data);

// Step 2: async background job
queue.add('saveToDB', data);


Worker:

new Worker('saveToDB', async job => {
  await db.save(job.data);
});









✅ Write Around

Write directly to DB, skip cache


❓ When to use Cache Aside?

Read-heavy systems


Example: Product catalog



❓ What is Read-Through Cache?


Cache automatically fetches data from DB on miss.

📌 Flow:

App → Cache → (miss) → Cache fetches DB → returns

🆚 Cache Aside:

In cache-aside, app handles DB
In read-through, cache handles DB

🧠 One-liner:

“Read-through cache delegates data loading responsibility to the cache layer itself.”






| Feature     | Read-Through  | Write-Through | Write-Back |
| ----------- | ------------- | ------------- | ---------- |
| Purpose     | Read          | Write         | Write      |
| DB Call     | On cache miss | Immediate     | Delayed    |
| Speed       | Medium        | Slow write    | Fast write |
| Consistency | Good          | Strong        | Eventual   |
| Complexity  | Medium        | Low           | High       |
| Risk        | Low           | Low           | High       |
