
db.messages.aggregate([
  {
    $unionWith: {
      coll: "usermessages"
    }
  }
])
