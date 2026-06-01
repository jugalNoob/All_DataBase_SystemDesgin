db.messages.aggregate([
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
  {$limit:3}
])




db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "user"
    }
  },

  {$limit:1}
])





db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "user"
    }
  },
  {
    $project: {
      userType: { $type: "$user" }
    }
  }
])




The number of documents stays the same, which is why it looks like nothing changed.

When $unwind becomes very useful
Post → comments array
User → roles array
Product → tags array
Order → items array
Lookup that returns multiple matches

In those cases, one document can become many documents after $unwind. That's where you'll clearly see the difference.