.

🎬 1. Netflix-Like System Schema (Video Streaming)
🧠 Core idea
Optimize for fast feed + watch history + recommendations
Heavy use of denormalization + event tracking
👤 Users Collection
User {
  _id: ObjectId,
  name: String,
  email: String,
  passwordHash: String,

  subscription: {
    plan: "basic" | "standard" | "premium",
    status: "active" | "cancelled",
    renewDate: Date
  },

  preferences: {
    languages: [String],
    genres: [String]
  },

  createdAt: Date
}
