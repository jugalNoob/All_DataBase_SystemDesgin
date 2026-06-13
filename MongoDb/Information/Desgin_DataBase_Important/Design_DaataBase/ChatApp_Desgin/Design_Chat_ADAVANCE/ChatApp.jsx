Perfect! Let’s design a MongoDB schema for a chat app, showing normalized (refs) vs denormalized (embedded) parts. I’ll make it simple and practical. 😄

1️⃣ Normalized Part: Users & Contacts (Reference Scheme)

Why normalized?

Users and contacts change frequently.
We want clean data and easy updates.

Collections:

Users

{
  "_id": 1,
  "username": "alice",
  "email": "alice@example.com"
}


Contacts / Friends

{
  "_id": 1,
  "user_id": 1,       // Alice
  "friend_id": 2      // Bob is a friend
}
{
  "_id": 2,
  "user_id": 1,
  "friend_id": 3      // Charlie is a friend
}


Diagram (Reference Scheme):

Users
 ├─ _id
 └─ username, email

Contacts
 ├─ _id
 ├─ user_id  ---> Users._id
 └─ friend_id ---> Users._id


✅ Pros: Easy to update friends list
❌ Need joins ($lookup) to get full friend info

2️⃣ Denormalized Part: Chats & Messages (Embedded Scheme)

Why denormalized?

Most reads: fetch conversation + messages together.
Fast retrieval of chat history.

Collection: Chats

{
  "_id": 101,
  "participants": [1, 2],  // Alice and Bob
  "messages": [
    { "sender_id": 1, "text": "Hi Bob!", "sent_at": "2026-03-29T08:00:00Z" },
    { "sender_id": 2, "text": "Hi Alice!", "sent_at": "2026-03-29T08:01:00Z" }
  ],
  "last_updated": "2026-03-29T08:01:00Z"
}


Diagram (Embedded Scheme):

Chats
 ├─ _id
 ├─ participants [user_id array]
 ├─ messages (embedded array)
 │    ├─ sender_id ---> Users._id
 │    ├─ text
 │    └─ sent_at
 └─ last_updated


✅ Pros: Fetch full conversation in one query
❌ Messages array can grow large → consider message pagination

3️⃣ Optional Denormalized Part: Recent Chats / Last Message
To speed up chat list retrieval (show last message for each chat):

Collection: RecentChats

{
  "_id": 1,
  "user_id": 1,
  "chat_id": 101,
  "last_message": "Hi Alice!",
  "last_sender": 2,
  "last_updated": "2026-03-29T08:01:00Z"
}

Embedded for fast UI rendering (no need to scan full messages array).
4️⃣ How it works together
Users & Contacts → Normalized (Refs)
Chats & Messages → Denormalized (Embedded)

Flow Example:

Alice and Bob are friends → stored in Contacts collection
Alice sends message → stored in Chats collection (embedded messages)
Fetch chat → one query returns all messages
Optional RecentChats → fast chat list for UI


| Feature        | Normalization       | Denormalization        |
| -------------- | ------------------- | ---------------------- |
| Data type      | Users, Contacts     | Chats, Messages        |
| MongoDB scheme | References (`$ref`) | Embedded documents     |
| Best for       | Frequently changing | Read-heavy, fetch-all  |
| Example usage  | Friend list updates | Chat history, timeline |


