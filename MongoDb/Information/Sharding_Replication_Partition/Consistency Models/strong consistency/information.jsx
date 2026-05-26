Great question 👍 this is core distributed systems concept.

Let’s make it very simple and interview-ready.

🧠 What is Strong Consistency?

👉 Strong consistency means:

“After a write, ALL users see the same latest data immediately.”

📌 Simple Example
Strong consistency system:
User A updates balance = 100 → 200


Now:

User A sees → 200
User B sees → 200
Server 1 sees → 200
Server 2 sees → 200

👉 ALL systems show SAME value instantly

🧠 Real Meaning

👉 “No stale data is allowed at any time”

🏦 Real-Life Example

In banking systems (like ATM balance):

If you withdraw ₹100:

You should NEVER see old balance anywhere
Even for 1 second

👉 That is strong consistency

🚀 Strong Consistency in Simple Words

“Read always returns the latest write immediately.”

🧠 Compare with Eventual Consistency

| Type                 | Meaning                                        |
| -------------------- | ---------------------------------------------- |
| Strong Consistency   | Everyone sees latest data immediately          |
| Eventual Consistency | Everyone will see latest data after some delay |



⚠️ Your Example Fix
Your case:
Primary = 20
Secondary = 10 ❌ (not updated yet)


👉 This is:

❌ Eventual consistency moment
✔ After sync → both become 20
🏗️ Where Strong Consistency is USED

Used in systems where correctness is critical:

Banking systems
Payment systems
Google Spanner (global DB)
Stock trading systems


🚀 Why Strong Consistency is HARD

Because:

Data must sync everywhere instantly
Network delay causes slowdown
System becomes less scalable



🧠 Trade-off (VERY IMPORTANT 🔥)


| Strong Consistency | Eventual Consistency |
| ------------------ | -------------------- |
| Correct always     | Fast system          |
| Slower             | Faster               |
| Hard scaling       | Easy scaling         |



🎯 FAANG INTERVIEW ANSWER

“Strong consistency means after a write
 operation, all reads return the latest
  updated value immediately across all nodes.
   It ensures correctness but reduces performance 
   and scalability due to synchronization overhead 
   across distributed systems.”

   

🧠 ONE-LINE MEMORY

👉 “Strong consistency = everyone sees same data instantly”

🚀 FINAL INSIGHT (VERY IMPORTANT)

Distributed systems always choose:

Strong Consistency ❌ (slower)
OR
Eventual Consistency ✅ (faster)


👉 That’s the CAP theorem trade-off