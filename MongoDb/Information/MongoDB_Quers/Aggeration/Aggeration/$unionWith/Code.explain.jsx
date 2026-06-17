db.registers.aggregate([
  {
    $unionWith: {
      coll: "users"
    }
  }
])





db.registers.aggregate([
  {
    $unionWith: {
      coll: "users",
      pipeline: [
        {
          $match: {
            age: { $gt: 18 }
          }
        }
      ]
    }
  }
])