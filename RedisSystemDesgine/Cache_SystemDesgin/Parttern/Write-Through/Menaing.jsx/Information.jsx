🔹 What is Write-Through?

👉 Write-Through means:
When you write data, it is stored 

in both Cache 

and Database at the same time (synchronously)




🔄 Flow

Client sends request

API writes to Database (MongoDB)

API also writes to Cache (Redis)

Only after both succeed → response is sent

🧠 Simple Code Example
// Write-Through
await mongo.insertOne(data)     // DB write
await redis.set("user:1", JSON.stringify(data))  // Cache write

return "Success"


👉 Both happen in the same request cycle

⚡ Key Idea

✔ Cache is always consistent with DB
❌ But write is slower than write-behind



| Feature           | Write-Through | Write-Behind |
| ----------------- | ------------- | ------------ |
| Write Speed       | Slower        | Faster       |
| Consistency       | Strong ✅      | Eventual ⚠️  |
| Risk of Data Loss | No ❌          | Yes ⚠️       |
| Complexity        | Simple        | Complex      |


🔵 Read Flow (Same for Both)

Check cache

If hit → return

If miss → fetch from DB → update cache

🎯 When to Use Write-Through

Use when:

Data must be consistent (banking, user profile)

You cannot lose data

System is not extremely high write-heavy

⚠️ Important Interview Point

👉 Write-Through can increase latency because:

DB is slow

Cache is fast

But request waits for both

🔥 One-Line Interview Answer

👉 “In write-through caching, every write is synchronously stored in both cache and database, ensuring strong consistency but increasing write latency.”

🧩 Visual (Quick)
Client → API → MongoDB
              ↓
            Redis


If you want to go deeper (this is where interviews get int