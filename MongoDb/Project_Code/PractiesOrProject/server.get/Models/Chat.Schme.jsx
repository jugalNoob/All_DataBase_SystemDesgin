Excellent 🔥
Now let’s design Hybrid Pattern for a Chat System (real production level).

We’ll think like systems built at scale such as:

WhatsApp

Slack

Goal:

Millions of users

Real-time messaging

Fast chat list loading

Infinite message history

No 16MB limit

High write throughput

🧠 Core Hybrid Idea for Chat

👉 Messages grow infinitely → store separately
👉 Conversation metadata (last message, unread count) → embed in conversation

So:

Messages → Separate collection (Referenced)

Conversation summary → Embedded in conversation (Hybrid)

🧱 1️⃣ Collections Overview

We will have:

1️⃣ Users
2️⃣ Conversations
3️⃣ Messages

🗂 2️⃣ Schema Design
✅ User Schema
const UserSchema = new mongoose.Schema({
  name: String,
  avatar: String,
  lastSeen: Date
});

✅ Conversation Schema (Hybrid Core
  
const ConversationSchema = new mongoose.Schema({
  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    index: true
  }],

  // 🔥 Embedded summary
  lastMessage: {
    text: String,
    senderId: mongoose.Schema.Types.ObjectId,
    timestamp: Date
  },

  unreadCount: {
    type: Map, // userId -> count
    of: Number
  }

}, { timestamps: true });


This is small and frequently read.

✅ Message Schema (Referenced, Scalable)
const MessageSchema = new mongoose.Schema({
  conversationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Conversation",
    index: true
  },

  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    index: true
  },

  text: String,
  delivered: Boolean,
  read: Boolean

}, { timestamps: true });


Messages grow infinitely → must be separate.

🔥 3️⃣ Write Flow (Production Thinking)

User sends message:

Step 1️⃣ Insert message
await Message.create({
  conversationId,
  senderId,
  text
});

Step 2️⃣ Update conversation summary
await Conversation.updateOne(
  { _id: conversationId },
  {
    $set: {
      lastMessage: {
        text,
        senderId,
        timestamp: new Date()
      }
    },
    $inc: {
      [`unreadCount.${receiverId}`]: 1
    }
  }
);


Better at scale:

Message Insert
   ↓
Kafka Event
   ↓
Conversation Updater Service
   ↓
Update summary


Avoids write contention during peak load.

🚀 4️⃣ Read Flow
🔹 Chat List Screen

User opens app → show recent chats

Query:

Conversation.find({ participants: userId })
  .sort({ updatedAt: -1 })
  .limit(20);


Fast because:

No message join

Only summary used

This is how WhatsApp loads chats instantly.

🔹 Open Conversation
Message.find({ conversationId })
  .sort({ createdAt: -1 })
  .limit(50);


Pagination with:

createdAt index

or messageId cursor

📊 Why Hybrid Is Perfect for Chat


| Problem               | Hybrid Solution      |
| --------------------- | -------------------- |
| Infinite messages     | Separate collection  |
| Fast chat list        | Embedded lastMessage |
| Unread counter        | Embedded             |
| 16MB limit            | Avoided              |
| High write throughput | Distributed          |



🔥 5️⃣ Scaling to 100k Messages / Minute

Problems if naive:

Updating conversation document too frequently

Hot document issue in group chats

Solutions:

1️⃣ Use Redis buffer for unread count
2️⃣ Batch update summary every few seconds
3️⃣ Partition messages by conversationId
4️⃣ Use Kafka for async updates

🏗 6️⃣ Sharding Strategy

Messages:

Shard by conversationId

Conversations:

Shard by _id

Avoid:

Sharding by timestamp only

🧠 7️⃣ Why Not Fully Embedded?

If we embed messages inside conversation:

messages: []


After few thousand messages:

❌ 16MB limit
❌ Slow document growth
❌ High lock contention

That’s why hybrid is required.

🎯 Interview-Level Answer

If interviewer asks:

“How would you design scalable chat storage?”

You say:

"I would use hybrid pattern.
Store messages separately for scalability.
Embed lastMessage and unread counters inside conversation for fast chat list rendering.
Use event-driven updates to prevent write contention."

That answer shows:

Understanding of infinite growth

Read optimization

Write scalability

Real-time system thinking

🚀 Final Architecture (At Scale)

Client
↓
WebSocket Gateway
↓
Message Service
↓
MongoDB (Messages)
↓
Kafka
↓
Conversation Updater
↓
MongoDB (Conversation Summary)

Used by systems like:

Slack