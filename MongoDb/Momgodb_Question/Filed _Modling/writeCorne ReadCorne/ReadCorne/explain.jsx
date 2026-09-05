1. What is Read Concern?

Read concern controls the consistency and visibility of data returned by MongoDB reads.

Imagine MongoDB has:

Primary
   ↓
Secondary 1
Secondary 2

A write happens:

User changes balance
₹1000 → ₹500

But replication takes some time:

Primary     → ₹500 ✅
Secondary 1 → ₹1000 ❌
Secondary 2 → ₹1000 ❌

Now suppose you perform a read.

The question is:

Should MongoDB return the newest
 data it sees, or only data that is 
 sufficiently committed/consistent?

That's what read concern helps control.



2. readConcern: "local"

This is basically:

"Give me the data available on the node I'm reading from, even if it isn't majority-committed."

Example:

db.users.find().readConcern("local")

Imagine:

Primary
balance = ₹500

Secondary
balance = ₹1000

If your read goes to the secondary, 
you could potentially see:

₹1000

even though the primary has:

₹500

This is called stale data.

Why use local?

Because you care more about:

🚀 Availability
🚀 Low latency

than strict consistency.

Common examples:

Social media feed
Analytics
Like/view counters
Search results
Dashboards

For example, if Instagram-like count says:

Likes: 100

and you're briefly behind:

Likes: 99

usually that's not a disaster.




3. readConcern: "majority"

This means:

"Only return data that has been acknowledged by a majority of voting members."

Imagine a 3-node replica set:

Primary
   ↓
Secondary 1
Secondary 2

A write happens:

balance = ₹500

Initially:

Primary     → ₹500
Secondary 1 → ₹500
Secondary 2 → ₹1000

Two out of three nodes have the new value.

2 / 3 = majority

So the data is considered majority committed.

A read with:

readConcern: "majority"

can see:

₹500
Why use it?

You want stronger consistency.

Examples:

Banking
Financial transactions
Inventory
Critical business state
4. local vs majority

This is the most important comparison.

local
"Give me what is currently available."

Can potentially read data that isn't majority committed.

majority
"Give me data that has been majority committed."

Stronger consistency.

5. Very important: Read Concern ≠ Read Preference

These are easy to confuse.

Read Concern

Asks:

"How consistent should the data I read be?"

Example:

readConcern: "majority"
Read Preference

Asks:

"Which replica-set member should I read from?"

Example:

readPreference: "secondary"

So:

Read Preference
      ↓
WHICH NODE?

Read Concern
      ↓
HOW CONSISTENT?

This is extremely important for MongoDB interviews.

6. readConcern: "local"

Think:

              MongoDB
                 ↓
        "What's available here?"
                 ↓
             Return it

It doesn't wait for majority commitment.

So it's generally lower latency.

7. readConcern: "majority"

Think:

              MongoDB
                 ↓
       "Is this majority committed?"
                 ↓
              YES
                 ↓
             Return it

If not sufficiently committed, MongoDB may wait or otherwise not expose that data under the applicable operation/transaction semantics.

8. What is snapshot?

This one is more advanced.

readConcern: "snapshot"

Think:

"Give me a consistent snapshot of the data."

Suppose you're reading multiple pieces of data:

Account A
Account B
Transaction history

You don't want your read to see a mixture of different states.

You want:

Point in time
      ↓
Consistent view
      ↓
All related reads see the same snapshot

This is particularly relevant with multi-document transactions.

9. Simple real-world example

Imagine a bank:

Account A = ₹10,000
Account B = ₹5,000

Transfer:

A → B
₹2,000

Correct final state:

A = ₹8,000
B = ₹7,000

You don't want an important transaction read to accidentally observe an inconsistent intermediate view.

That's where stronger read semantics and transactions matter.

10. Social media example

Suppose someone posts:

"Hello!"

Replication:

Primary
  ↓
Post exists

Secondary
  ↓
Post not replicated yet

A user reads from a secondary.

With weaker consistency, they might temporarily not see the post.

For social media, that's often acceptable because:

Low latency > perfect immediate consistency

So local can make sense depending on the architecture.

11. Your Kafka comparison

Your table is approximately right, but don't treat the Kafka mapping as an exact equivalence.

MongoDB
Write Concern
      ↓
How strongly should my WRITE be acknowledged?

Read Concern
      ↓
What consistency/visibility should my READ have?
Kafka
Producer ACK
      ↓
How strongly should my MESSAGE WRITE be acknowledged?

Consumer behavior / isolation
      ↓
What records/state should the consumer be allowed to observe?

They're conceptually related, but MongoDB read concern is not directly the same thing as Kafka consumer consistency.

🔥 Interview answer

If interviewer asks:

"What is MongoDB read concern?"

Say:

Read concern determines the consistency and visibility guarantees for data returned by MongoDB read operations. For example, local can return data available on the node even if it isn't majority committed, while majority reads data that has been majority committed.

Then remember:

readConcern
     ↓
"HOW CONSISTENT?"

readPreference
     ↓
"FROM WHICH NODE?"

And:

writeConcern
     ↓
"HOW STRONGLY SHOULD MY WRITE BE ACKNOWLEDGED?"

readConcern
     ↓
"WHAT LEVEL OF CONSISTENCY SHOULD MY READ HAVE?"