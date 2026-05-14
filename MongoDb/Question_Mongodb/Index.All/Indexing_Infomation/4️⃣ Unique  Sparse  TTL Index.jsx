4️⃣ Unique / Sparse / TTL Index

| Type       | Syntax                                           | Purpose                                         |
| ---------- | ------------------------------------------------ | ----------------------------------------------- |
| **Unique** | `{ age: 1 }, { unique: true } { expireAfterSeconds: 3600 }`                   | Prevent duplicate values                        |
| **Sparse** | `{ age: 1 }, { sparse: true }`                   | Index only documents that have the field        |
| **TTL**    | `{ createdAt: 1 }, { expireAfterSeconds: 3600 }` | Automatically delete documents after a set time |



db.manapis.createIndex(
  { name: 1 },
  { unique: true }
)



5️⃣ Covered Query

A query is covered if all fields returned are in the index

MongoDB does not need to fetch documents → very fast

Example:

db.manapis.createIndex({ age: 1, name: 1 })
db.manapis.find(
  { age: { $lt: 25 } },
  { age: 1, name: 1, _id: 0 }
).explain("executionStats")


Only IXSCAN is used

totalDocsExamined = 0 → no collection fetch

✅ Perfect for performance-critical queries

6️⃣ Explain in MongoDB

db.collection.find(...).explain("executionStats") shows:

winningPlan → plan MongoDB chose

stage → COLLSCAN or IXSCAN

totalKeysExamined → number of index keys scanned

totalDocsExamined → number of documents fetched

nReturned → number of documents returned

Helps analyze performance and determine if indexes are used correctly

7️⃣ Practical Example

Suppose manapis has this index:

db.manapis.createIndex({ age: 1, name: 1 })

Query
db.manapis.find({ age: { $lt: 25 }, name: "Grant" }, { age: 1, name: 1, _id: 0 }).limit(5).explain("executionStats")

Output Analysis

winningPlan.stage = FETCH → IXSCAN → uses compound index

totalDocsExamined = nReturned → efficient

Covered query possible if all projected fields in index

8️⃣ Interview-Level Notes

Always mention IXSCAN vs COLLSCAN

Explain leftmost prefix rule for compound indexes

Show unique / sparse / TTL awareness

Discuss covered queries → best for performance

Use explain("executionStats") to verify index usage

If you want, I can make a visual diagram showing COLLSCAN vs IXSCAN, single vs compound index, and covered query flow — it’s perfect for whiteboard interviews.

Do you want me to make that diagram?