db.registers.aggregate([
  {
    $replaceWith: {
      name: "$name"
    }
  }
])

db.manapis.aggregate([{$replaceWith:'$name'}])



db.message.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "user"
    }
  },
  {
    $unwind: "$user"
  },
  {
    $replaceWith: "$user"
  }
])

