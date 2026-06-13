For a chat application like WhatsApp, best practice is:

Inside a Chat Room
Hello
How are you?
Fine
See you

Oldest → Newest (top to bottom)

MongoDB query:

Message.find({ roomId })
.sort({ createdAt: 1 })

Why?

✅ Natural reading order

✅ User can follow the conversation easily

✅ New messages appear at the bottom

✅ This is how most chat apps work

Chat List (Conversation List)
Friend A  10:15
Friend B  10:10
Friend C  09:50

Newest conversation first:

Chat.find()
.sort({ lastMessageTime: -1 })
Real-world Design
Screen	Sort
Chat List	createdAt: -1 (newest first)
Messages Inside Chat	createdAt: 1 (oldest first)

So for message history inside a room:

Top
↓
Hello
How are you?
Fine
See you
↑
Bottom (new message arrives here)

This is generally considered the best user experience.


Yes, exactly.


await Message.find({
  senderId,
  receiverId
})


.sort({ createdAt: -1 })

.limit(50);

What happens?

Step 1: Find messages
{
  senderId,
  receiverId
}

Example:

{
  senderId: "A",
  receiverId: "B"
}

Get messages sent from A → B.

Step 2: Sort by newest first

.sort({ createdAt: -1 })

Example data:

10:00  Hello
10:05  How are you?
10:10  Fine
10:15  See you

After sorting:

10:15  See you
10:10  Fine
10:05  How are you?
10:00  Hello

Newest messages come first.

Step 3: Return only 50
.limit(50)

If there are:

100,000 messages

MongoDB returns only:

Latest 50 messages

instead of loading all 100,000.

Real Chat App

Usually you fetch messages in both directions:

await Message.find({
  $or: [
    {
      senderId: userA,
      receiverId: userB
    },
    {
      senderId: userB,
      receiverId: userA
    }
  ]
})
.sort({ createdAt: -1 })
.limit(50);

This gives the latest 50 messages of the conversation between A and B.

Why the index?

