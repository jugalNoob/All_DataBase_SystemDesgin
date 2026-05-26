🔥 How Elections Work in MongoDB (Replica Set)

MongoDB elections happen in a Replica Set when the Primary node fails.

Replica Set =

Primary
Secondary
Secondary


Only one node can be Primary at a time (it accepts writes).

🚨 When Does Election Happen?

Election triggers when:

Primary crashes

Network partition occurs

Primary steps down manually

Primary becomes unreachable

🧠 Step-by-Step Election Process
1️⃣ Primary Fails

Secondaries stop receiving heartbeat from Primary (heartbeat every ~2 seconds).

After ~10 seconds (default timeout):

They assume Primary is down.

2️⃣ Election Starts

Eligible Secondary nodes:

Must be up-to-date

Must have voting rights

Must have priority > 0

One secondary becomes candidate.

3️⃣ Voting

Each node gets 1 vote.

To win election:

👉 Must receive majority votes

Example:

If 3-node replica set:

Need 2 votes

If 5-node replica set:

Need 3 votes

4️⃣ New Primary Elected

Winning candidate becomes new Primary.

Other nodes replicate from it.

🔥 Important Terms
🗳 Majority

More than half of voting members.

⏱ Election Timeout

Default ~10 seconds before starting election.

🔢 Term

Each election increases a term number.
Helps avoid split-brain.

🚨 What Is Split Brain?

Split brain = two nodes think they are Primary.

MongoDB prevents this by:

Using majority voting

Using term numbers

Rejecting writes from old primary

🔥 What Happens To Your Application During Election?

For a few seconds:

❌ Writes fail
⚠️ Reads may fail (depending on read preference)

After new Primary:

✅ System resumes automatically

🔥 Example (Your Login System)

If Primary crashes while:

User logs in
Insert login record
Insert outbox event


During election:

API may return temporary error

Driver automatically retries (if retryWrites enabled)

After election:

New primary handles requests

🧠 Advanced Interview Concepts
🔹 Priority

You can configure:

priority: 2


Higher priority node is more likely to become Primary.

🔹 Arbiter Node

Special node:

Has vote

Stores no data

Helps reach majority

Used in 2-node setups.

🔹 Hidden Node

No vote

No read traffic

Used for backups / analytics

🔥 Real Production Advice

For high availability:

Use odd number of nodes:

3 nodes (minimum production)

5 nodes (better fault tolerance)

Never use 2 nodes without arbiter.

🎯 Election Timeline (Typical)

| Step              | Time          |
| ----------------- | ------------- |
| Primary crash     | 0 sec         |
| Heartbeat missed  | 10 sec        |
| Election          | 1–2 sec       |
| New Primary ready | ~12 sec total |


🚀 Senior-Level Interview Answer

If interviewer asks:

What happens if MongoDB primary fails?

You say:

"Replica set detects failure via heartbeat timeout, triggers election, majority vote selects new primary, and system resumes with minimal downtime. Writes are unavailable during election window."

🔥 That’s strong distributed systems knowledge.