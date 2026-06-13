await Message.find({
  senderId,
  receiverId
})
.sort({ createdAt: -1 })
.limit(50);