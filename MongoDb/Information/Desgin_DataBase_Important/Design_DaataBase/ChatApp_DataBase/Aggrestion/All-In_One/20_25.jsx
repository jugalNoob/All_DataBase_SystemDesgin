1. Most Active Sender
db.messages.aggregate([
  {
    $group: {
      _id: "$senderId",
      total: {
        $sum: 1
      }
    }
  },
  {
    $sort: {
      total: -1
    }
  },
  {
    $limit: 1
  }
])
22. Top 5 Active Senders
db.messages.aggregate([
  {
    $group: {
      _id: "$senderId",
      total: {
        $sum: 1
      }
    }
  },
  {
    $sort: {
      total: -1
    }
  },
  {
    $limit: 5
  }
])



23. Sender + Receiver 


db.messages.aggregate([
  {
    $group: {
      _id: {
        sender: "$senderId",
        receiver: "$receiverId"
      },
      totalMessages: {
        $sum: 1
      }
    }
  }
])



24. Last Message of Every Conversation


db.messages.aggregate([
  {
    $sort: {
      createdAt: -1
    }
  },
  {
    $group: {
      _id: {
        sender: "$senderId",
        receiver: "$receiverId"
      },
      lastMessage: {
        $first: "$message"
      },
      lastTime: {
        $first: "$createdAt"
      }
    }
  }
])



25. Join User Details ($lookup)



db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "senderId",
      foreignField: "_id",
      as: "sender"
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "receiverId",
      foreignField: "_id",
      as: "receiver"
    }
  }
])