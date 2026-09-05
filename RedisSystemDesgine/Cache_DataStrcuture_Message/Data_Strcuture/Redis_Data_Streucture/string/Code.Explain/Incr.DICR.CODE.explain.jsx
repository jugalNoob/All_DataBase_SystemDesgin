Here’s a very simple real Node.js API using Redis INCR + DECR (views/likes counter) 🚀

🚀 1. Install Redis client
npm install express redis
⚙️ 2. Node.js Code (Simple API)
const express = require("express");
const { createClient } = require("redis");

const app = express();
app.use(express.json());

// Redis connection
const client = createClient();
client.connect();


// 🔥 INCR → Increase views by 1
app.post("/post/:id/view", async (req, res) => {
  const postId = req.params.id;

  const views = await client.incr(`post:${postId}:views`);

  res.send({
    message: "View added",
    totalViews: views
  });
});


// 🔥 DECR → Decrease views by 1
app.post("/post/:id/view/remove", async (req, res) => {
  const postId = req.params.id;

  const views = await client.decr(`post:${postId}:views`);

  res.send({
    message: "View removed",
    totalViews: views
  });
});


// 🔥 GET current views
app.get("/post/:id", async (req, res) => {
  const postId = req.params.id;

  const views = await client.get(`post:${postId}:views`);

  res.send({
    postId,
    views: Number(views || 0)
  });
});


// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
🧠 3. Simple explanation
🔥 INCR API
POST /post/1/view

👉 Redis runs:

INCR post:1:views

👉 Result:

10 → 11 → 12
🔻 DECR API
POST /post/1/view/remove

👉 Redis runs:

DECR post:1:views

👉 Result:

12 → 11 → 10
🔍 GET API
GET /post/1

👉 Redis:

GET post:1:views
🧠 4. Real meaning (very simple)
Action	Redis command	Meaning
Add view	INCR	+1 view
Remove view	DECR	-1 view
Get views	GET	current count
🔥 5. Real-world use

This same system is used in:

YouTube views 🎥
Instagram likes ❤️
Blog views 📝
Game score 🎮
🧠 Interview answer

INCR and DECR in Redis are used to safely update counters like views and likes in real time. In Node.js APIs, we use them for fast, atomic updates without database load.

If you want next level, I can show:

🚀 
Rate limiter using INCR (VERY IMPORTANT interview question)
🚀 
Likes system (INCRBY + unique user SET)