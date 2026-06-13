🔥 findOneAndUpdate() — Meaning (Interview Ready)

👉 Simple Definition:

“findOneAndUpdate() finds a document, updates it,
and returns the document — all in a single operation.”

✅ Syntax
db.collection.findOneAndUpdate(
  filter,
  update,
  options
)

⚙️ Example
db.manapis.findOneAndUpdate(
  { _id: 1 },
  { $inc: { views: 1 } }
)

📌 What Happens
Finds document with _id: 1


Increments views

Returns the document
🔥 Important Options
✅ Return Updated Document

db.manapis.findOneAndUpdate(
  { _id: 1 },
  { $inc: { views: 1 } }
)



db.manapis.findOneAndUpdate({age:50} , {$inc:{age:1}},
  { returnDocument: "after" })





👉 Returns updated document (default = old document)

✅ Upsert (Insert if not exists)
db.manapis.findOneAndUpdate(
  { _id: 10 },
  { $set: { name: "Jugal" } },
  { upsert: true }
)

📊 Example
Before
{ "_id": 1, "views": 10 }

After
{ "_id": 1, "views": 11 }

🚀 Why Use This? (Very Important)

👉 Instead of:

findOne()
updateOne()


✔ Use:

findOneAndUpdate()


👉 Single atomic operation
👉 Avoids race conditions

🔥 Real Use Cases
Increment views and return updated count
Update status and fetch updated data
Atomic counters (like your $inc use cases)
Job processing (Kafka / queue systems)
⚠️ Common Mistake

❌ Without operator:

findOneAndUpdate({ _id: 1 }, { name: "Jugal" })


👉 Replaces document ❌

✔ Correct:

{ $set: { name: "Jugal" } }

🧠 Interview One-Liner

“findOneAndUpdate() performs an atomic find-and-modify operation and returns the document, making it useful for concurrency-safe updates.”
