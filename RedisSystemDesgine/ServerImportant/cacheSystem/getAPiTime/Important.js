GET    → cache-aside (Redis)
POST   → DB write + optional SET (write-through)
PUT    → DB update + DEL cache
DELETE → DB delete + DEL cache





🧠 The Core Conflict
❓ Option A
POST → delete ALL cache


✔ Always correct
❌ But very expensive

❓ Option B
POST → do NOT delete (or selective delete)


✔ Fast and scalable
❌ Risk of stale data

❌ Why “Delete ALL Cache” Is a Bad Idea

Example:

search:iphone:1:10
search:iphone:2:10
search:samsung:1:10
search:price:low
...


👉 You might have thousands of keys

If you do:

await redisClient.flushAll(); ❌


or

await redisClient.del("search:*"); ❌

Problems:
💥 Redis spike
💥 DB suddenly overloaded (cache miss storm)
💥 Latency increase

👉 This is called cache meltdown

✅ Real Production Strategy (What You Should Do)
🔥 1. Use TTL (Most Common Solution)
search:* → EX 30–120 sec


👉 When POST happens:

Do nothing
Let cache expire naturally

✔ Simple
✔ Scalable
✔ Industry standard

🔥 2. Selective Invalidation (If Needed)

If you KNOW impact:

Example:

POST new mobile product


👉 Only delete:

search:mobile:*


But:

❗ Hard to maintain
❗ Needs tagging system

🔥 3. Hybrid Approach (Best Practice)
Hot data → short TTL
Critical updates → selective DEL

🧠 Real System Thinking
Example: E-commerce
User searches:
search:iphone:1

New product added

👉 Do you delete everything?

❌ No

👉 Instead:

Let TTL handle it (60 sec delay acceptable)
Or invalidate only key categories (optional)