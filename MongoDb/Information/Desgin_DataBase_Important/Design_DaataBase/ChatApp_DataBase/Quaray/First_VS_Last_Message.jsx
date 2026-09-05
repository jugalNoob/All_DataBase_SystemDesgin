For a chat app, it depends on what you're fetching.

1. Messages inside a chat room


await Message.find({
  senderId,
  receiverId
})
.sort({ createdAt: 1 })
.limit(50);

Result:

Hello
How are you?
Fine
See you

✅ Good for displaying conversation history.




2. Latest 50 messages (more scalable)
const messages = await Message.find({
  senderId,
  receiverId
})
.sort({ createdAt: -1 })
.limit(50);

messages.reverse();

MongoDB gets the newest 50 efficiently:

See you
Fine
How are you?
Hello

Then reverse in Node.js:

Hello
How are you?
Fine
See you

✅ Better when a room may contain thousands or millions of messages.



3. Aggregation with $lookup

Your syntax has some mistakes. Correct version:

await Message.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "senderId",
      foreignField: "_id",
      as: "user"
    }
  },
  {
    $sort: {
      createdAt: -1
    }
  }
]);

Use $lookup only when you need user details along with messages.

Which is best?
Small/medium chats
Message.find()
.sort({ createdAt: 1 })

Simple and easy.

Large-scale production chat (WhatsApp-style)
Message.find()
.sort({ createdAt: -1 })
.limit(50);

Then:

messages.reverse();

Why?

Database reads newest messages quickly.
Uses index efficiently.
Less data scanned.
Better for pagination/infinite scroll.
Interview answer

For a high-scale chat application:

Message.find({ roomId })
.sort({ createdAt: -1 })
.limit(50);

Then reverse on the frontend or backend before displaying.

This gives:

Fast database query
Efficient indexing on createdAt
Correct chat order (oldest → newest in UI)

That's the approach typically used in large messaging systems.