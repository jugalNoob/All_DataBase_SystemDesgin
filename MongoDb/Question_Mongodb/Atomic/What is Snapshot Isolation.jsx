Excellent 🔥
Now let’s deeply understand Snapshot Isolation (SI) — this is advanced system design + database concept.

Used in databases like:

PostgreSQL Global Development Group

Oracle

MongoDB Inc.

🧠 1️⃣ What is Snapshot Isolation?

👉 Each transaction sees a snapshot (copy) of the database
👉 That snapshot is taken at the start of the transaction

Meaning:

Even if other transactions modify data,
you continue seeing the old consistent version.

🔍 Simple Example

Initial:

Account Balance = 1000

Transaction A starts

It sees balance = 1000 (snapshot created)

Transaction B updates balance to 500 and commits

Now:

Outside world sees 500

Transaction A still sees 1000

Because it works on its snapshot.

🔥 2️⃣ What Snapshot Isolation Prevents

Snapshot Isolation prevents:

✅ Dirty Reads

(You can’t see uncommitted data)

✅ Non-Repeatable Reads

(Read same row twice → same value)

⚠️ But It Does NOT Fully Prevent
❌ Write Skew Problem

This is the important interview trap.

🧠 3️⃣ Write Skew Example (Classic Interview Case)

Two doctors on-call rule:

Rule:

At least 1 doctor must be on call.

Initial:

Doctor A = On
Doctor B = On


Transaction 1:

Sees both ON

Turns A OFF

Transaction 2:

Sees both ON (snapshot!)

Turns B OFF

Both commit.

Final state:

Doctor A = OFF
Doctor B = OFF ❌


Rule violated.

Snapshot Isolation allowed this.

Because:

They updated different rows

No direct write conflict

🚀 4️⃣ How Snapshot Isolation Works Internally

Uses:

👉 MVCC (Multi-Version Concurrency Control)

Instead of locking rows:

Old versions are kept

Each transaction reads version valid at start time

Writes create new version

This improves concurrency.

📊 Snapshot vs Serializable

| Feature             | Snapshot    | Serializable |
| ------------------- | ----------- | ------------ |
| Dirty Read          | ❌           | ❌            |
| Non-repeatable Read | ❌           | ❌            |
| Write Skew          | ⚠️ Possible | ❌ Prevented  |
| Performance         | Faster      | Slower       |
| Locking             | Minimal     | Heavy        |


🧠 5️⃣ Snapshot Isolation in MongoDB

MongoDB multi-document transactions provide:

👉 Snapshot isolation

Meaning:

Consistent view inside transaction

Write conflicts detected

Not fully serializable

🔥 6️⃣ Why Big Systems Prefer Snapshot

Fully serializable:

Heavy locking

Low throughput

Bad for distributed systems

Systems like:

Amazon

Uber

Prefer:

Snapshot isolation

Optimistic concurrency

Eventual consistency

Because scalability > strict ordering.

🧠 7️⃣ When To Use Snapshot Isolation?

Use when:

✅ Financial consistency needed
✅ Inventory deduction
✅ Multi-step transaction consistency

Avoid when:

❌ High-throughput counters
❌ Analytics
❌ Logging
🎯 Interview-Perfect Answer

If interviewer asks:

"What is Snapshot Isolation?"

You say:

"Snapshot Isolation ensures that a transaction sees a consistent snapshot of the database taken at its start time. It prevents dirty and non-repeatable reads but does not fully prevent write skew anomalies."

That answer is 🔥 strong.

🧠 Memory Trick

Snapshot = Frozen View
Serializable = One-by-one execution