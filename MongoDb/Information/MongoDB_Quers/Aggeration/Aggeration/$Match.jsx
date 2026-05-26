db.manapis.aggregate([
  {
    $match: {
      $and: [
        { gender: "male" },
        { age: { $gt: 30 } }
      ]
    }
  }
])


db.manapis.aggregate([
  // Step 1: Filter male users (case-insensitive)
  { $match: { gender: { $regex: /^male$/i } } },

  // Step 2: Keep only name and age
  { $project: { name: 1, age: 1 } },

  // Step 3: Write the result to a new collection "maleUsers"
  { $merge: { into: "maleUsers" } }
])