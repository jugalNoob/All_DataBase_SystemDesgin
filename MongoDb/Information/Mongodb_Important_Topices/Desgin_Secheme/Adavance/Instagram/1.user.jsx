📸 2. Instagram-Like System Schema
🧠 Core idea
Feed generation is hardest part
Strong read optimization
Hybrid (fan-out + fan-in)
👤 Users
User {
  _id: ObjectId,
  username: String,
  email: String,
  passwordHash: String,

  profilePic: String,
  bio: String,

  followersCount: Number,
  followingCount: Number,

  createdAt: Date
}