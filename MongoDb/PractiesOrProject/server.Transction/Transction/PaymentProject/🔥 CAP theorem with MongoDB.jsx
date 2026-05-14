🔥 CAP Theorem with MongoDB

CAP Theorem says:

In a distributed system, you can only guarantee 2 out of 3:

C → Consistency

A → Availability

P → Partition Tolerance

When a network partition happens, you must choose:

👉 Consistency OR Availability

🧠 What Each Means
🔹 Consistency (C)

Every read gets the latest write.

If user updates wallet → next read must show updated value.

🔹 Availability (A)

System always responds (no error), even if data is stale.

🔹 Partition Tolerance (P)

System continues working even if network between nodes breaks.

In real distributed systems → Partition tolerance is mandatory.

So the real choice is:

C vs A (when partition happens)

🔥 How MongoDB Fits in CAP?

MongoDB uses Replica Set architecture:

Primary
  ↓
Secondary1
  ↓
Secondary2

🚨 Case: Network Partition Happens

Imagine:

Primary gets isolated.

Now MongoDB must choose:

Option 1 → Prioritize Consistency (CP)

Old primary stops accepting writes

New primary elected

Some requests may fail

✔ Data remains consistent
❌ Temporary unavailability

MongoDB chooses THIS by default.

So MongoDB is generally:

✅ CP (Consistency + Partition Tolerance)
🔥 Example in Real Life (Your Wallet System)

If network breaks:

Would you prefer:

A) System continues but shows wrong balance ❌
B) System rejects requests temporarily but keeps data correct ✅

MongoDB chooses option B (CP).

🔥 But MongoDB Can Be Tuned

Depending on:

writeConcern

readConcern

Read preference (primary / secondary)

You can shift behavior slightly.

Example:

readPreference: "secondary"


Now system is more available, but might read stale data.

So:

MongoDB can behave closer to AP in some configurations.

🧠 Interview-Level Explanation

If interviewer asks:

Is MongoDB CP or AP?

You answer:

"MongoDB is primarily CP under CAP theorem because it prioritizes consistency during network partitions by electing a new primary and rejecting writes from isolated nodes. However, by tuning read preferences and write concerns, it can behave closer to AP."

🔥 That’s a strong distributed systems answer.

🔥 CAP in Your Login + Outbox System

For:

🔐 Wallet / Payment

Use:

writeConcern: majority

readConcern: majority
→ Strong consistency (CP behavior)

📧 Email Notification

Use:

writeConcern: 1

async queue
→ Availability prioritized

🎯 CAP Summary Table

| System Type                   | CAP Choice                 |
| ----------------------------- | -------------------------- |
| MongoDB default               | CP                         |
| Cassandra                     | AP                         |
| Traditional SQL (single node) | CA (no partition handling) |


🚀 Real Senior-Level Insight

CAP theorem only matters during network partition.

Most of the time:

You get C + A together.

The tradeoff activates only when partition happens.