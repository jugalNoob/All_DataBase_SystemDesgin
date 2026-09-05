🧠 What is a Partial Index?

A partial index is an index that is created only on documents that match a condition.

👉 Instead of indexing the whole collection
👉 It indexes only a subset of documents

⚡ 1. Basic syntax
db.users.createIndex(
  { age: 1 },
  { partialFilterExpression: { age: { $gte: 18 } } }
)
🚀 2. Simple meaning

👉 “Index only those users whose age ≥ 18”

So MongoDB will:

❌ NOT index all documents
✅ Index only matching condition documents
🧠 3. Real-world example
Scenario: Active users only
db.users.createIndex(
  { email: 1 },
  { partialFilterExpression: { isActive: true } }
)
This means:
Only active users are indexed
inactive users are ignored
⚡ 4. Why partial index is used?
✔ 1. Save memory

Less index size

✔ 2. Faster writes

Fewer index updates

✔ 3. Faster queries

Smaller index → faster lookup

🚀 5. Real system design use case
Example: e-commerce system
Only index pending orders:
db.orders.createIndex(
  { createdAt: -1 },
  { partialFilterExpression: { status: "PENDING" } }
)

👉 Now:

Only pending orders are indexed
Delivered orders are NOT indexed



🧠 6. How query uses partial index?

Query:

db.orders.find({ status: "PENDING" })


👉 MongoDB uses partial index


BUT THIS QUERY WON’T USE IT:


db.orders.find({ status: "DELIVERED" })

Because it is not in index condition.



⚡ 7. Partial index vs normal index



| Feature       | Normal Index    | Partial Index           |
| ------------- | --------------- | ----------------------- |
| Coverage      | Full collection | Subset only             |
| Memory usage  | High            | Low                     |
| Write speed   | Slower          | Faster                  |
| Query support | All queries     | Only matching condition |



🧠 8. Important interview insight
❓ Why partial index is better than normal index?

👉 Because it reduces:

index size
RAM usage
write overhead
🚀 9. Trick interview question
❓ Can partial index replace normal index?

👉 NO

Because:

It only works for filtered subset
Not for all queries
⚡ 10. Important behavior
✔ Partial index is NOT automatic filtering for all queries

MongoDB only uses it when:

👉 query matches filter condition

🧠 11. Simple mental model
Normal Index = index everything
Partial Index = index only selected documents
🚀 12. Real Node.js use case
Example: login system
db.users.createIndex(
  { email: 1 },
  { partialFilterExpression: { deleted: false } }
)

👉 Only active users indexed
👉 deleted users ignored

🔥 13. One-line interview answer

👉 “Partial index in MongoDB is an index that includes only documents matching a filter expression, reducing index size, improving write performance, and optimizing queries for specific subsets of data.”


