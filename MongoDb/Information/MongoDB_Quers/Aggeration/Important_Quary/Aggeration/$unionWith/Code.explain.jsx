db.registers.aggregate([
  {
    $unionWith: {
      coll: "users"
    }
  }
])



db.messages.aggregate([
  {
    $unionWith: {
      coll: "usermessages"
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