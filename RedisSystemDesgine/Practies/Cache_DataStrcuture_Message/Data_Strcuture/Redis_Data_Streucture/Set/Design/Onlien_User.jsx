e users,Let’s build a simple real Node.js + Redis SET example with API (very interview-friendly 🚀)

We’ll do a “Unique Online Users” API using Redis SET

🔥 Problem

We want to:

Add users when they come online
Ensure no duplicate users
Fetch all online users
Remove user when offline

We will use Redis SET (SADD, SMEMBERS, SREM)

🧠 Why SET here?

Because:

Users must be unique
Fast add/remove/check
🏗️ Install Redis client
npm install express redis
🚀 Node.js + Redis Code (Simple API)
const express = require("express");
const { createClient } = require("redis");

const app = express();
app.use(express.json());

// Redis connection
const client = createClient();

client.connect().then(() => {
  console.log("Redis connected");
});

// 🔹 Add user (login / online)
app.post("/online", async (req, res) => {
  const { userId } = req.body;

  // SADD → add into SET (unique automatically)
  await client.sAdd("online_users", userId);

  res.send({
    message: "User marked online",
    userId,
  });
});

// 🔹 Get all online users
app.get("/online", async (req, res) => {
  const users = await client.sMembers("online_users");

  res.send({
    onlineUsers: users,
  });
});

// 🔹 Check if user is online
app.get("/online/:id", async (req, res) => {
  const userId = req.params.id;

  const isOnline = await client.sIsMember("online_users", userId);

  res.send({
    userId,
    online: isOnline,
  });
});

// 🔹 Remove user (logout / offline)
app.delete("/online/:id", async (req, res) => {
  const userId = req.params.id;

  await client.sRem("online_users", userId);

  res.send({
    message: "User removed",
    userId,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
🔥 How Redis SET is working here
1. Add user
SADD online_users "user1"
2. Add same user again
SADD online_users "user1"

👉 Ignored automatically (no duplicate)

3. Get all users
SMEMBERS online_users

Output:

["user1", "user2"]
4. Check user exists
SISMEMBER online_users "user1"
5. Remove user
SREM online_users "user1"
🔥 Real-world use cases

This same pattern is used in:

🟢 Online users in chat apps
🟢 Unique visitors tracking
🟢 Feature flags (user groups)
🟢 Tag systems (posts, blogs)
🟢 Prevent duplicate requests
🧠 Interview answer (very important)

We use Redis SET in Node.js to store unique values like online users. It automatically prevents duplicates and provides fast operations like add (SADD), check (SISMEMBER), and remove (SREM), making it ideal for real-time systems.