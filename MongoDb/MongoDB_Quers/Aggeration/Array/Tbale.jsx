🔥 3. $elemMatch (simple array condition)

Used in find queries

db.manapis.find({
  hobbies: { $elemMatch: { $eq: "cricket" } }
})


OR simpler:

db.manapis.find({
  hobbies: "cricket"
})