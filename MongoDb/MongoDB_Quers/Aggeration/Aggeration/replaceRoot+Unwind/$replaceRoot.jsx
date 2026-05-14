db.manapis.aggregate([
  { $unwind: "$hobbies" },
  { $replaceRoot: { newRoot: { hobby: "$hobbies" } } }
])



db.manapis.aggregate([
  { $replaceRoot: { newRoot: "$address" } }
])



db.manapis.aggregate([
  {
    $replaceRoot: {
      newRoot: { $mergeObjects: ["$$ROOT", "$address"] }
    }
  }
])
