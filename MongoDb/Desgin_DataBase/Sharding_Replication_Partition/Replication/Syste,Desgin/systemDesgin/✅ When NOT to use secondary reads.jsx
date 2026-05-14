Great 👍 — this is a very important interview + real-world decision topic.

Using secondary reads blindly can break your system, so let’s be very clear 👇

🧠 When NOT to Use Secondary Reads

👉 Rule:
Avoid secondary reads when you need “latest and correct data” ❗

⚠️ 1️⃣ When Strong Consistency is Required
❌ Problem:

Secondaries are eventually consistent (replication delay)

Write → Primary (updated)
      → Secondary (delay)

🚫 Don’t use for:
Payment confirmation
Wallet balance
Order status

👉 You might read old data

⚠️ 2️⃣ Immediately After Write (Read-After-Write)
❌ Problem:

User writes data and immediately reads it

POST /user
GET /user


👉 Secondary may not have updated yet

🚫 Avoid:
Profile update → instant fetch
Chat message → instant display
⚠️ 3️⃣ Critical Business Logic
❌ Problem:

Wrong data = wrong decision

🚫 Examples:
Stock trading systems
Inventory management
Ticket booking

👉 Even 1-second delay = issue

⚠️ 4️⃣ Transactions
❌ Problem:

Transactions require consistent view of data

👉 MongoDB transactions expect primary reads

⚠️ 5️⃣ Low Traffic Systems
❌ Problem:

Replication adds complexity but no benefit

👉 If:

< 100 requests/sec


👉 Just use primary

⚠️ 6️⃣ When Data Freshness > Performance
❌ Example:
Real-time dashboards
Live bidding systems

👉 Must show latest value

📊 Quick Summary

| Use Case         | Secondary Read? |
| ---------------- | --------------- |
| Payments         | ❌ No            |
| Chat (real-time) | ❌ No            |
| User feed        | ✅ Yes           |
| Analytics        | ✅ Yes           |
| Reports          | ✅ Yes           |


🔥 Real-World Pattern
Critical APIs → Primary
Non-critical APIs → Secondary

🧠 Interview Answer

👉
“Secondary reads should not be used when strong consistency is required, such as in financial transactions or immediate read-after-write scenarios, because replication is asynchronous and may return stale data.”

🚀 Pro Tip (Very Important)

👉 Hybrid approach:

POST → Primary
GET (critical) → Primary
GET (non-critical) → Secondary


If you want next level 🔥
I can explain:

✅ How to solve stale read problem (readConcern, writeConcern)
✅ Real production strategy (Instagram, Uber)
✅ CAP theorem with MongoDB