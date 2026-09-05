10. What is TTL index?

TTL (Time To Live) automatically deletes documents after time.

db.sessions.createIndex(
  { createdAt: 1 },
  { expireAfterSeconds: 3600 }
)

👉 Used in:

OTP expiry
Sessions
Logs
11. What is partial index?

Index only some documents.

db.users.createIndex(
  { age: 1 },
  { partialFilterExpression: { age: { $gt: 18 } } }
)

👉 Saves space + faster indexing

12. What is sparse index?

Only indexes documents where field exists.

db.users.createIndex({ phone: 1 }, { sparse: true })
13. Difference: Sparse vs Partial Index
Sparse	Partial
Index missing fields only	Index based on condition
Simple	More powerful
Less control	More control
14. What is explain() in indexing?

Used to analyze query performance.

db.users.find({ age: 25 }).explain("executionStats")

Shows:

COLLSCAN or IXSCAN
Execution time
Docs examined
15. How to check index usage?
db.users.getIndexes()
16. How to drop index?
db.users.dropIndex("index_name")

or

db.users.dropIndex({ age: 1 })
17. Real interview trick question
❓ Why indexing is not always good?

👉 Because:

It slows writes
Uses memory
Wrong index can be ignored by query planner
Low selectivity index is useless
18. Advanced question: When MongoDB ignores index?

MongoDB may ignore index when:

Collection is small
Query returns large % of data
Wrong index order
Poor selectivity
19. Real-world example (Node.js system)

If you have:

1M users
login API
search by email

👉 Best index:

db.users.createIndex({ email: 1 }, { unique: true })
20. Bonus: Most asked interview question
❓ How index improves performance?

Because MongoDB uses:

B-Tree structure
Logarithmic search O(log n)
instead of:
Linear scan O(n)