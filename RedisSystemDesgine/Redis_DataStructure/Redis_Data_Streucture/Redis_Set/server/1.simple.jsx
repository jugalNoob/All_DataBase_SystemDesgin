Perfect 👍 — let’s take Redis Set exactly like your format and go:

👉 Concept → Simple code → Real project → When to use

🧩 Redis Set (Your Table Style)
Data Type	Use Case

| Data Type | Use Case                         |
| --------- | -------------------------------- |
| Set       | Unique data (likes, users, tags) |



🧠 What is Set?

In Redis:

👉 Set = unordered collection of unique values

post:1:likes → {user1, user2, user3}


✔ No duplicates
✔ Fast operations
✔ Perfect for “unique tracking”

🧪 1️⃣ Simple Code (Understand First)
import { createClient } from "redis";

const redis = createClient();
await redis.connect();

// Add users who liked a post
await redis.sAdd("post:1:likes", "user1");
await redis.sAdd("post:1:likes", "user2");

// Get all users
const users = await redis.sMembers("post:1:likes");

// Check if user liked
const isLiked = await redis.sIsMember("post:1:likes", "user1");

// Count likes
const count = await redis.sCard("post:1:likes");

console.log(users);     // ['user1', 'user2']
console.log(isLiked);   // 1
console.log(count);     // 2
