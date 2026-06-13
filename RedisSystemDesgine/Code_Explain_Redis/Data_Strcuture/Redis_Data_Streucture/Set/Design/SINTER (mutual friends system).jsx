Here’s a real Node.js + Redis SET SINTER API (Mutual Friends System) — very common in system design + backend interviews 🚀

🧠 Problem

We want to find:

Mutual friends between two users (like Facebook / Instagram)

We use Redis:

Each user has a SET of friends
We use SINTER to find common friends
🏗️ Data Model in Redis
user:1:friends = {user2, user3, user4}
user:2:friends = {user3, user4, user5}

👉 Mutual friends = {user3, user4}

🚀 Install dependencies
npm install express redis
⚙️ Node.js + Redis API
const express = require("express");
const { createClient } = require("redis");

const app = express();
app.use(express.json());

// Redis connection
const client = createClient();
client.connect().then(() => {
  console.log("Redis connected");
});


// 🔹 Add friend connection
app.post("/add-friend", async (req, res) => {
  const { userId, friendId } = req.body;

  // mutual relationship (both sides)
  await client.sAdd(`user:${userId}:friends`, friendId);
  await client.sAdd(`user:${friendId}:friends`, userId);

  res.send({
    message: "Friend added",
  });
});


// 🔹 Get all friends of a user
app.get("/friends/:userId", async (req, res) => {
  const { userId } = req.params;

  const friends = await client.sMembers(`user:${userId}:friends`);

  res.send({
    userId,
    friends,
  });
});


// 🔹 🧠 Mutual Friends API (SINTER)
app.get("/mutual-friends", async (req, res) => {
  const { user1, user2 } = req.query;

  // SINTER → common values between two sets
  const mutual = await client.sInter(
    `user:${user1}:friends`,
    `user:${user2}:friends`
  );

  res.send({
    user1,
    user2,
    mutualFriends: mutual,
  });
});


// 🔹 Remove friend
app.delete("/remove-friend", async (req, res) => {
  const { userId, friendId } = req.body;

  await client.sRem(`user:${userId}:friends`, friendId);
  await client.sRem(`user:${friendId}:friends`, userId);

  res.send({
    message: "Friend removed",
  });
});


// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
🔥 How SINTER works here
Example:
user:1 = {A, B, C}
user:2 = {B, C, D}
API call:
GET /mutual-friends?user1=1&user2=2
Redis operation:
SINTER user:1 user:2
Output:
["B", "C"]
⚡ Why SET + SINTER is powerful?
✔ Fast (O(min(n,m)))
✔ No duplicate handling needed
✔ Perfect for social graphs
🧠 Real-world use cases

This exact pattern is used in:

👥 Facebook mutual friends
📸 Instagram “People you may know”
🎮 Gaming friend suggestions
💼 LinkedIn connections
📺 Netflix recommendations (simplified graph)
🔥 Interview Answer (must remember)

We store each user's friends in Redis SET. To find mutual friends, we use SINTER which returns common elements between two sets. This is efficient because Redis performs set operations in memory with very low latency.

🚀 Bonus (Advanced Interview Tip)

Instead of computing live every time:

Option 1 (live)
SINTER user:1 user:2
Option 2 (cached result)
SET mutual:user1:user2 [...]

✔ Used in large-scale systems for performance