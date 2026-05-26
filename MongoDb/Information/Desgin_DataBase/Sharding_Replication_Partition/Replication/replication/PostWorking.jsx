Yes 👍 — your understanding is almost correct, just one important detail to fix.

🧠 Correct Answer

👉 When you POST (insert) data in MongoDB:

Data is written ONLY to Primary first ❗
Then replicated to Secondary nodes

🔥 Step-by-Step Flow
Client (Node.js)
        ↓
     Primary  ← write happens here
        ↓
     Oplog entry created
        ↓
Secondaries read oplog
        ↓
Apply same data

📊 ASCII Flow
        ┌──────────────┐
        │   Primary    │  ← WRITE happens here
        └──────┬───────┘
               │ (oplog replication)
        ┌──────┴───────┐
        │              │
        ▼              ▼
 ┌────────────┐  ┌────────────┐
 │ Secondary  │  │ Secondary  │
 │  (copy)    │  │  (copy)    │
 └────────────┘  └────────────┘

❗ Important Correction

❓ “data stored in both primary and secondary?”

👉 ✅ YES (eventually)
👉 ❌ BUT NOT directly

✔ First → Primary
✔ Then → copied to Secondaries

⚡ Real Example
insertOne({ user_id: 101 })


👉 Flow:

→ Stored in Primary
→ Added to oplog
→ Secondary1 copies it
→ Secondary2 copies it

⚠️ Important Concept: Delay

👉 Replication is asynchronous (default)

So:

Primary → immediate

Secondary → slight delay (milliseconds)


🔥 Write Concern (Very Important)

You can control behavior:

Default:
w:1 → only primary confirms

Strong consistency:

w:"majority" → wait until most replicas confirm

🧠 Final Interview Answer

👉
“In MongoDB replication, writes are first applied to the primary node. Then the operation is recorded in the oplog, and secondary nodes replicate the data asynchronously by replaying the oplog.”

🚀 Simple Memory Trick
Write → Primary
Copy → Secondary


If you want next level 🔥