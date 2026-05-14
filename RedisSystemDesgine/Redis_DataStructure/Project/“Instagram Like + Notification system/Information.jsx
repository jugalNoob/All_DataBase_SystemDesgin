Great—here’s a simple, clean design for
👉 Instagram Like + Notification system using Set + ZSET + Kafka (no over-complication)

🧩 🧠 Core Idea

We use:

Set → store who liked a post (no duplicates)
ZSET → store notifications (sorted by time)
Kafka → handle events asynchronously
🏗️ Simple Architecture
User → Node API → Kafka → Consumer → Redis (Set + ZSET)

🔄 Flow (Step-by-Step)
1️⃣ User Likes a Post ❤️
POST /like
{ userId: 101, postId: 55, ownerId: 200 }

2️⃣ API Sends Event to Kafka
Event:
{
  type: "LIKE",
  userId: 101,
  postId: 55,
  ownerId: 200,
  time: 1710000000
}


👉 API is fast (no heavy work)

3️⃣ Kafka Consumer Processes Event
🔹 Step A → Store Like (SET)
SADD post:55:likes 101


👉 Ensures:

No duplicate likes ✅
🔹 Step B → Create Notification (ZSET)
ZADD user:200:notifications 1710000000 "101 liked your post"


👉 Sorted by time
👉 Latest notification comes first

📥 4️⃣ Get Notifications API
GET /notifications

ZREVRANGE user:200:notifications 0 10


👉 Returns latest 10 notifications ⚡

📊 5️⃣ Count Likes
SCARD post:55:likes


👉 Instant like count

🧩 Simple ASCII Design (Interview Ready)
        ┌──────────────┐
        │   Client     │
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │  Node API    │
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │   Kafka      │
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │  Consumer    │
        └──────┬───────┘
        ┌──────▼───────┐
        │    Redis     │
        │ SET + ZSET   │
        └──────┬───────┘
               ▼
     Likes + Notifications

⚡ Why This Design is Powerful

✅ No duplicate likes → Set
✅ Sorted notifications → ZSET
✅ Scalable → Kafka
✅ Fast reads → Redis

🎯 Interview One-Line

👉
“We use Redis Set to store unique likes, ZSET for time-ordered notifications, and Kafka for scalable asynchronous processing.”

🔥 Bonus (Small Upgrade)

👉 Add unread notifications

ZADD user:200:unread_notifications score message
