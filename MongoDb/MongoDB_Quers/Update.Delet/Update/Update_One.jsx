db.manapis.updateOne(
  { price: 2002 },
  { $inc: { price: 1 } }
)



✅ 5. $rename → Rename field
db.manapis.updateOne(
  { _id: 1 },
  { $rename: { "fname": "firstName" } }
)


✔ Changes field name





db.manapis.updateOne(
  { price: 2003 },
  { $set: { price: 69 } }
)


db.manapis.updateOne(
  { price: 69 },
  { $mul: { price: 2 } }
)



db.collection.updateOne(
  { _id: 1 },
  { 
    $inc: { score: 5 },
    $max: { highScore: 100 },
    $rename: { oldField: "newField" }
  }
)



✅ 3. $push → Add to array
db.manapis.updateOne(
  { _id: 1 },
  { $push: { hobbies: "coding" } }
)


✔ Adds element to array




✅ 4. $unset → Remove field
db.manapis.updateOne(
  { _id: 1 },
  { $unset: { age: "" } }
)


✔ Deletes age field