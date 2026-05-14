Good question — Write-Around Cache is the third 
important pattern (after write-through & write-behind). 
Let’s make it crystal clear 👇

🔹 What is Write-Around?

👉 Write-Around means:
When you write data, it goes directly to the database
❌ Cache is NOT updated during write

🔄 Flow
🟢 WRITE (POST / UPDATE)

Client → API

API writes only to Database (MongoDB)

Cache (Redis) is skipped ❌

🔵 READ (GET)

Check Redis

If cache miss → fetch from DB

Then store in cache (lazy loading)

🧠 Code Example
// Write-Around (NO cache update)
await mongo.insertOne(data)

// Later during read:
let cached = await redis.get("user:1")

if (!cached) {
  let data = await mongo.findOne({ id: 1 })
  await redis.set("user:1", JSON.stringify(data))
  return data
}

⚡ Key Idea

✔ Avoids filling cache with unused data
✔ Cache only stores frequently accessed data

🧩 Real-Life Analogy

📦 You store items directly in a warehouse (DB)
🛒 Only when someone asks → you bring it to the shop (cache)

🔥 Advantages

Saves cache memory ✅

Avoids unnecessary cache writes ✅

Good for write-heavy systems

⚠️ Disadvantages

First read is slow (cache miss)

Cache can be empty initially

Not good for frequently read data

🆚 Compare All 3 (Very Important for Interview)

| Pattern       | Write Flow       | Speed  | Consistency | Use Case    |
| ------------- | ---------------- | ------ | ----------- | ----------- |
| Write-Through | Cache + DB       | Slow   | Strong      | Banking     |
| Write-Behind  | Cache → DB later | Fast   | Eventual    | Analytics   |
| Write-Around  | DB only          | Medium | Strong      | Write-heavy |



🎯 When to Use Write-Around

Use when:

Too many writes 🔥

Data is rarely read

You don’t want to pollute cache

🔥 One-Line Interview Answer

👉 “Write-around caching writes data directly to the database and skips the cache, which is only populated on reads, helping avoid unnecessary cache usage in write-heavy systems.”

🧠 Pro Interview Tip

👉 Many real systems use hybrid strategy:

Write-Around for writes

Cache-Aside for reads

If you want next level 🚀