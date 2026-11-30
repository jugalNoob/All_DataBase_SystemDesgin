Read Amplification

Read Amplification — Simple Explanation
Read amplification happens when a database or storage system must perform more read operations or read more data than the application actually needs.

For example, your Node.js API needs one user's record, but the database has to examine many records or read several storage files to find it.
1. Simple example
Suppose you run this MongoDB query:
const user = await User.findOne({
  email: "jugal@example.com"
});


You only need one user.

But imagine the database scans 100,000 documents to find that user. This is an example of excessive read work.
Node.js API

Needs 1 user

MongoDB

Examines many documents

Returns 1 matching user


The database does more work than you expected. This can increase latency and consume disk I/O.