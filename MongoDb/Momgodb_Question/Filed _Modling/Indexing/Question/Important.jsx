🧠 MongoDB Indexing – Q&A
1. What is an index in MongoDB?

An index is a special data structure that stores a small portion of the collection’s data in an efficient way so queries can find documents faster.

👉 Without index → MongoDB scans all documents (COLLSCAN)
👉 With index → MongoDB jumps directly (IXSCAN)

2. Why do we need indexing?
Faster read queries
Improves performance in large collections
Avoids full collection scan
Helps sorting and filtering
3. What happens without index?

MongoDB performs:

COLLSCAN (Collection Scan)

It checks every document → very slow for large data.

4. What happens with index?

MongoDB uses:

IXSCAN (Index Scan)

It uses B-tree structure → very fast lookup.

5. Types of Indexes in MongoDB
✔ Single Field Index
db.users.createIndex({ age: 1 })
✔ Compound Index
db.users.createIndex({ age: 1, name: 1 })
✔ Unique Index
db.users.createIndex({ email: 1 }, { unique: true })
✔ Text Index
db.articles.createIndex({ title: "text" })
✔ Hashed Index
db.users.createIndex({ userId: "hashed" })
6. What is compound index order importance?

Yes, order matters.

Index:

{ age: 1, name: 1 }

Works for:

age
age + name

❌ Not efficient for:

name only

👉 This is called prefix rule

7. What is index cardinality?

Cardinality = uniqueness of values.

High cardinality → email, userId (good for indexing)
Low cardinality → gender, status (less effective)
8. What is a covering index?

A query is covered when all required fields exist in index itself.

👉 No document lookup needed → super fast

Example:

db.users.createIndex({ age: 1, name: 1 })

Query:

db.users.find({ age: 25 }, { name: 1 })
9. What is index overhead?

Indexes improve read speed but:

Slow down writes (insert/update/delete)
Consume memory
Need maintenance