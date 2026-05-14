🔥 Partial Index in MongoDB

A Partial Index is an index that only includes documents that match a specific condition.

👉 Instead of indexing the entire collection, MongoDB indexes only filtered documents.

📌 Why We Need Partial Index?

Imagine:

{
  name: "Jugal",
  email: "jugal@gmail.com",
  isActive: true
}


Suppose:

1 million users

Only 100k are isActive: true

If you create a normal index:

db.users.createIndex({ email: 1 })


👉 It indexes all 1 million documents.

But if your queries mostly search active users:

db.users.find({ email: "jugal@gmail.com", isActive: true })


Then you can create:

✅ Partial Index Example
db.users.createIndex(
  { email: 1 },
  { partialFilterExpression: { isActive: true } }
)

🧠 What Happens Internally?

Only documents where isActive: true are indexed

Inactive users are NOT stored in index

Smaller index size

Faster queries

Less memory usage

🚀 Real Production Use Cases
1️⃣ Soft Delete System
{ deleted: false }


Only index non-deleted documents.

2️⃣ Login System (your area 🔥)

Index only verified users:

db.users.createIndex(
  { email: 1 },
  { partialFilterExpression: { emailVerified: true } }
)

3️⃣ Orders

Index only pending orders:

{ status: "pending" }

📊 Compare Index Types
Type	Indexes All Docs?	Memory Usage	Speed
Normal Index	✅ Yes	High	Normal
Partial Index	❌ No (Filtered)	Low	Faster
⚠️ Important Interview Point

Query must match the filter condition.

This will use index:

db.users.find({
  email: "a@gmail.com",
  isActive: true
})


This will NOT use index:

db.users.find({
  email: "a@gmail.com"
})


Because filter condition missing.

🎯 When To Use Partial Index?

Use it when:

Large collection

Frequent queries with specific condition

Want smaller index

Want better performance

Using soft delete

Using status-based filtering