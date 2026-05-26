Perfect 🔥—Likes & Comments system is a classic Many-to-Many + scaling interview question.

I’ll show you:

✅ Schema design
✅ Why it’s M:N
✅ How real apps scale it
🧠 1. Core Idea
👍 Likes
One user can like many posts
One post can be liked by many users

👉 M:N (User ↔ Post)

💬 Comments
One user can comment on many posts
One post can have many comments

👉 1:N (Post → Comments)
👉 but also User → Comments (1:N)

🏗️ 2. Collections Design
👤 User
{
  _id: "u1",
  username: "jugal"
}

📝 Post
{
  _id: "p1",
  content: "Hello world",
  userId: "u1",
  createdAt: new Date()
}

👍 3. Like Schema (M:N 🔥)

👉 Use junction collection

const likeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post",
    required: true
  }
}, { timestamps: true });

🔗 Why M:N?
User ───< Like >─── Post
   (M)              (M)

🔍 Example Data
[
  { "userId": "u1", "postId": "p1" },
  { "userId": "u2", "postId": "p1" },
  { "userId": "u1", "postId": "p2" }
]

💬 4. Comment Schema

👉 Separate collection (NOT embedded ❗)

const commentSchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post",
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

🔗 Relationship
Post (1) ─────< Comments (Many)
User (1) ─────< Comments (Many)

⚡ 5. Important Indexing (VERY IMPORTANT 🔥)
// Likes
db.likes.createIndex({ userId: 1, postId: 1 }, { unique: true })
db.likes.createIndex({ postId: 1 })

// Comments
db.comments.createIndex({ postId: 1 })

🚀 6. Real API Design
👍 Like Post
POST /like

Like.create({ userId, postId })

❌ Unlike
Like.deleteOne({ userId, postId })

💬 Add Comment
POST /comment

Comment.create({ userId, postId, text })

📖 Get Comments
Comment.find({ postId }).limit(10)

⚠️ Common Mistakes (Interview Trap 🚨)
❌ Wrong (Don’t do this)
Post:
{
  likes: [u1, u2, u3, ...100k] ❌
}


👉 Problem:

Huge array ❌
Memory issue ❌
Slow ❌
⚡ 7. Scaling Strategy (Advanced 🔥)
🟢 Use Counters
Post:
{
  likeCount: 1000,
  commentCount: 500
}


👉 Avoid counting every time

🟢 Redis Cache
Cache like counts
Cache top comments
🟢 Pagination
Comment.find({ postId }).skip(0).limit(10)

🟢 Kafka (Async)
Send notification:
👉 “Someone liked your post”
🧩 Final Architecture
User ───< Like >─── Post
User ───< Comment >── Post

🎯 Interview Answer (Perfect 🔥)

Likes are modeled as a many-to-many relationship using a junction collection that stores userId and postId. Comments are stored as a separate collection with references to both user and post, forming a one-to-many relationship. Indexing and counters are used to ensure scalability in high-traffic systems like Instagram.

🚀 If You Want Next Level

I can go deeper into:

✅ Instagram Feed system (MOST IMPORTANT 🔥)
✅ Real-time notifications (WebSocket)
✅ Redis ZSET (ranking posts)
✅ 10M+ users architecture