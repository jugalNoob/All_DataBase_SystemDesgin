Why Read Concern Exists

Suppose you have a replica set:

Primary
   |
Secondary1
   |
Secondary2

User inserts:

{
  name: "Jugal"
}

The data reaches the Primary first.

Replication to Secondaries takes a little time.

During that time:

Primary      -> Has data
Secondary1   -> Not yet
Secondary2   -> Not yet

If your application reads from a secondary, it may get old data.

Read Concern controls this behavior.

Types of Read Concern


1. local (Default)


db.users.find().readConcern("local")

Meaning:

Return whatever data this node currently has.

No waiting.

Example
Primary      -> 100 records
Secondary1   -> 99 records

Reading from Secondary1:

99 records

because it hasn't caught up yet.

Advantage

✅ Fastest

Disadvantage

❌ Can read stale data

2. majority


db.users.find().readConcern("majority")

Meaning:

Only return data that has been replicated to a majority of nodes.

Example:

Primary
Secondary1
Secondary2

Majority = 2 nodes.

If a write exists only on Primary:

Primary      -> New record
Secondary1   -> Not yet
Secondary2   -> Not yet

Read Concern "majority" will not show it yet.

Only after:

Primary      -> New record
Secondary1   -> New record

will the read return it.

Advantage

✅ More consistent

Disadvantage

❌ Slightly slower

3. available


readConcern: { level: "available" }

Meaning:

Return available data immediately.

No guarantee of consistency.

Mostly used in distributed/sharded environments.

Advantage

✅ Very fast

Disadvantage

❌ Can be inconsistent

4. linearizable

Strongest consistency.

readConcern: { level: "linearizable" }

Meaning:

Read from the current primary and guarantee the latest acknowledged write.

Example:

Write Success
      |
Immediately Read

You are guaranteed to see that write.

Advantage

✅ Strongest consistency

Disadvantage

❌ Slowest

Used rarely for highly critical systems.

5. snapshot

Used inside transactions.

session.startTransaction({
  readConcern: {
    level: "snapshot"
  }
})

Meaning:

Every query in the transaction sees the same snapshot of data.

Example

Transaction starts:

Account A = 1000
Account B = 500

Another user changes data:

Account A = 800

Your transaction still sees:

Account A = 1000
Account B = 500

until it finishes.

This gives a consistent view.