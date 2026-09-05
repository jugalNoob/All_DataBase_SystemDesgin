Qwhat what is differmet ? //Interview Question

db.manapis.findOneAndUpdate(
  { _id: 1 },
  { $inc: { views: 1 } },
    { returnDocument: "after" })

)

📌 What Happens
Finds document with _id: 1


Increments views

Returns the document

10. Update all adults
db.manapis.updateMany(
  { age: { $gte: 18 } },
  { $set: { status: "ADULT" } }
)