/ Simple user Check Informationm 

🚀 Step 4: Optimize Populate (Interview Level)

👉 Select only needed fields


const messages = await Message.find()

  .populate("from", "name email")
  
  .populate("to", "name");


👉 Improves performance (VERY IMPORTANT)



db.messages.aggregate([
  {
    $lookup: {
      from: "users",          // collection name
      localField: "from",     // message.from
      foreignField: "_id",    // user._id
      as: "fromUser"
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "to",
      foreignField: "_id",
      as: "toUser"
    }
  }
])