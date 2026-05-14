⚠️ BUT IMPORTANT (INTERVIEW GOLD)
❗ Problem: Replication Delay
Primary updated → 20
Secondary still → 10 ❌


👉 This is called:

Eventual Consistency




Primary = 20
Secondary = 10
Is this eventual consistency?

👉 ✔ Yes — this is exactly what happens in eventual consistency

🚀 Correct definition

👉 Eventual Consistency means:

Data will become consistent after some time, not immediately.

⚙️ Your example explained
Primary DB → 20  (updated)
Secondary DB → 10 (old value)


👉 At this moment:

Data is inconsistent
Replication is not yet complete
⏳ After some time
Primary DB → 20
Secondary DB → 20


👉 Now:
✔ System becomes consistent

🔥 So yes, this situation is:

👉 Temporary inconsistency → Eventual Consistency system

⚠️ Important correction

👉 The state:

Primary = 20
Secondary = 10


is NOT called “eventual consistency”

👉 It is called:

❗ Inconsistent state

👉 The system type is:
✔ Eventually consistent system

🧠 Better way to say it (interview)

Instead of saying:

❌ “This is eventual consistency”

Say:

“This system follows eventual consistency because replicas may temporarily have stale data but will become consistent over time.”

📊 Simple diagram
Time → 

Write happens
   ↓
Primary = 20
Secondary = 10   ← temporary inconsistency
   ↓
Replication sync
   ↓
Primary = 20
Secondary = 20   ← eventual consistency achieved

🚀 Real-world examples

Systems that use eventual consistency:

DynamoDB
Cassandra
MongoDB (replica sets - secondary reads)
Kafka consumers
💡 Why companies use this

✔ High performance
✔ High availability
✔ Scales easily

⚠️ Trade-off

❌ Not always latest data
✔ Faster system

🔥 Final answer

👉 Your example is correct
👉 That situation shows temporary inconsistency in an eventually consistent system