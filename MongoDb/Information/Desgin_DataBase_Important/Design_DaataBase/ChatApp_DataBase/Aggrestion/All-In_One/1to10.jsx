1. All Messages
db.messages.find({})
2. All Messages Grouped Together
db.messages.aggregate([
  {
    $group: {
      _id: null,
      messages: {
        $push: "$message"
      }
    }
  }
])

Output

{
  _id: null,
  messages: [
    "Hi",
    "Hello",
    "How are you?"
  ]
}
3. Latest Messages First
db.messages.find().sort({
    createdAt: -1
})
4. Latest Message Per Sender
db.messages.aggregate([
  {
    $sort: {
      createdAt: -1
    }
  },
  {
    $group: {
      _id: "$senderId",
      lastMessage: {
        $first: "$message"
      },
      date: {
        $first: "$createdAt"
      }
    }
  }
])
5. Messages Grouped By Sender
db.messages.aggregate([
  {
    $group: {
      _id: "$senderId",
      messages: {
        $push: "$message"
      }
    }
  }
])
6. Messages Grouped By Receiver
db.messages.aggregate([
  {
    $group: {
      _id: "$receiverId",
      messages: {
        $push: "$message"
      }
    }
  }
])
7. Conversation Between Two Users
db.messages.find({
  $or: [
    {
      senderId: ObjectId("USER1"),
      receiverId: ObjectId("USER2")
    },
    {
      senderId: ObjectId("USER2"),
      receiverId: ObjectId("USER1")
    }
  ]
}).sort({
  createdAt: 1
})
8. Count Messages Per User
db.messages.aggregate([
  {
    $group: {
      _id: "$senderId",
      totalMessages: {
        $sum: 1
      }
    }
  }
])
9. Count Messages Received
db.messages.aggregate([
  {
    $group: {
      _id: "$receiverId",
      received: {
        $sum: 1
      }
    }
  }
])
10. Unread Messages
db.messages.find({
    isRead: false
})