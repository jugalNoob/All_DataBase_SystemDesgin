Excellent 🔥 — this is a must-know interview topic (failover in distributed systems).

Let’s make it simple + real-world clear.

🧠 Scenario: Primary Fails

You have a replica set:

Primary (P)
Secondary (S1)
Secondary (S2)

💥 What happens when Primary crashes?
Primary ❌ (down)
S1, S2 still alive

🔥 Step-by-Step Failover Process
🔹 1. Heartbeat Detection
All nodes check each other (heartbeat)

S1 → “Primary not responding ❗”
S2 → “Primary down ❗”

🔹 2. Election Starts 🗳️
Secondaries vote to elect new primary

🔹 3. New Primary Selected
S1 becomes Primary ✅
S2 remains Secondary

🔹 4. System Recovers
Writes → New Primary (S1)
Reads → Secondaries

📊 Visual
Before Failure:

   P   S1   S2

After Failure:

   ❌   P    S
        ↑
    New Primary

⏱️ Downtime
Few seconds (typically 2–10 sec)


👉 During this time:

❌ Writes fail
✔ Reads may still work (from secondary)

🔥 Important Terms
🟢 Automatic Failover
No manual action needed
MongoDB handles it automatically

🟡 Election
Process of choosing new primary

🔴 Rollback (Advanced)
If old primary had unreplicated data
→ that data may be lost

⚠️ Real Problem
Client still tries old primary ❌


👉 Solution:

Use mongos / driver auto-retry

🧠 In Sharded Cluster

Remember:

Each shard = replica set


👉 So:

If Shard 2 Primary fails
→ Only Shard 2 affected
→ Other shards still work

🎯 Perfect Interview Answer

“If the primary node fails in a MongoDB replica set, the secondary nodes detect the failure via heartbeat and initiate an election process. One of the secondaries becomes the new primary, ensuring high availability. During the election, writes are temporarily unavailable.”

💡 Easy Memory Trick
Primary dies → Election → New Primary

🚀 Pro Level Insight (🔥)
✔ Replication → handles failure
✔ Sharding → handles scaling
✔ Together → production-ready system

🔥 Bonus (Impress Interviewer)

Say this line:

“Failover is automatic in MongoDB, but applications must handle temporary write failures during the election phase.”