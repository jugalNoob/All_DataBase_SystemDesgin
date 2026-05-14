🧱 2️⃣ Database Design (ASCII)
✅ Users Collection
Users
────────────────────────────
_id        (ObjectId)
name       (String)
email      (String)
createdAt
updatedAt

✅ Conversation Collection
Conversations
────────────────────────────
_id
participants [userId1, userId2]
createdAt
updatedAt


👉 Example:

{
  _id: 101,
  participants: [1, 2]
}

✅ Messages Collection (Scalable 🔥)
Messages
────────────────────────────
_id
chatId      → Conversation._id
sender      → Users._id
text
createdAt
updatedAt


👉 Example:

{
  _id: 5001,
  chatId: 101,
  sender: 1,
  text: "Hello"
}