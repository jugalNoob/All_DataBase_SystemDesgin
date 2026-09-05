db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "name", /// this send to message
      foreignField: "name", /// this is reciver to message
      as: "users"
    }
  }
])