2. MongoDB → Schema + Unique Index (Data Integrity)
🔹 Schema

MongoDB schema defines structure of your data.

Example:

{
  _id: ObjectId,
  email: String,
  name: String,
  createdAt: Date
}


👉 Schema = “What fields exist in a document”

🔹 Unique Index

Used to prevent duplicates + speed lookup

Example:

db.users.createIndex({ email: 1 }, { unique: true })

Meaning:
No two users can have same email
Fast search on email
🔥 MongoDB Key Idea:
_id = primary identity
index = performance + uniqueness rule