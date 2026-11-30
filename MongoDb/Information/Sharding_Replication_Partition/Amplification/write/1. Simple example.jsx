1. Simple example
Suppose your Node.js API updates a user's age.
await User.updateOne(
  { _id: userId },
  { $set: { age: 25 } }
);


Your application performs one logical write.

But internally, the storage engine might also need to:
- Write updated data to storage pages.
- Update indexes.
- Record changes in a journal or write-ahead log.
- Write or reorganize data later during compaction.
These operations depend on the database and storage engine.
Node.js API

1 logical update

Database storage engine

Data + indexes + logging + storage maintenance

Physical storage writes

Potentially more work than the original logical update


That extra work is the basic idea behind write amplification.