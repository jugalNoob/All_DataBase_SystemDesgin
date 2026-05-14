🔥 MongoDB deleteOne() vs deleteMany() (Interview Ready)

These methods are used to remove documents from a collection.

✅ 1. deleteOne() → Delete Single Document
🔹 Syntax
db.collection.deleteOne(filter)

🔹 Example
db.manapis.deleteOne({ age: 20 })


👉 Deletes only the first matching document

📌 Example

Before

[
  { "age": 20 },
  { "age": 20 }
]


After

[
  { "age": 20 }
]


✔ Only one document removed

✅ 2. deleteMany() → Delete Multiple Documents
🔹 Syntax
db.collection.deleteMany(filter)

🔹 Example
db.manapis.deleteMany({ age: 20 })


👉 Deletes ALL matching documents

📌 Example

Before

[
  { "age": 20 },
  { "age": 20 }
]


After

[]


✔ All matching documents removed

⚠️ VERY IMPORTANT (Danger Zone)
❌ Delete Everything
db.manapis.deleteMany({})


👉 Deletes entire collection data 💀

🚀 Advanced Usage
🔥 Delete with condition
db.manapis.deleteMany({ age: { $lt: 18 } })

🔥 Delete with limit (Alternative way)

👉 MongoDB doesn’t support limit in delete directly

✔ Workaround:

db.manapis.find({ age: 20 }).limit(1)


Then delete by _id

🔥 Return Result
const result = db.manapis.deleteMany({ age: 20 })


👉 Output:

{ "acknowledged": true, "deletedCount": 2 }

💡 Real Use Cases (System Design)
Remove expired sessions → deleteMany()
Delete user account → deleteOne()
Cleanup logs → deleteMany()
GDPR data removal → deleteMany()
🧠 Interview One-Liner

“deleteOne() removes a single document, while deleteMany() removes all matching documents based on the filter.”