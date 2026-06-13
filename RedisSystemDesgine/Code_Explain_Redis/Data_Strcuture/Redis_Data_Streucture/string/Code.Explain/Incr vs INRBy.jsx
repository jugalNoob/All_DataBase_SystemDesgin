🧠 What is Atomic Increment in Redis?
🔹 Simple meaning

Atomic increment means Redis increases a number safely without conflicts, even when multiple users update it at the same time.

No data loss, no race condition.

🔥 What is INCR?
INCR views

👉 Meaning:

Increase value by 1

Example:
SET views 10
INCR views

Result:

11
🔥 What is INCRBY?
👉 Meaning:

Increase value by a custom number

Syntax:
INCRBY key number
Example:
SET likes 100
INCRBY likes 5

Result:

105
🧠 Difference between INCR and INCRBY
Command	Meaning	Example
INCR	+1 increase	INCR views → 10 → 11
INCRBY	increase by N	INCRBY views 5 → 10 → 15
⚡ Why it is called “Atomic”?
🔥 Important concept

Atomic means:

Operation happens completely or not at all

Problem without atomicity:

If 2 users update at same time:

views = 10
User A → +1
User B → +1

❌ Wrong result (non-atomic system):

11 (one update lost)
✔ Redis solution:

Redis handles it internally:

INCR is atomic → both updates are applied safely

Final result:

12


| Command | Meaning                        |
| ------- | ------------------------------ |
| INCR    | +1                             |
| INCRBY  | +N                             |
| Atomic  | Safe in multi-user environment |



const express = require("express");
const { createClient } = require("redis");

const app = express();
app.use(express.json());

// Redis connection
const client = createClient();
client.connect().then(() => {
  console.log("Redis connected");
});


// 🔥 1. Increase views (INCR)
app.post("/post/:id/view", async (req, res) => {
  const postId = req.params.id;

  // INCR → +1 view
  const views = await client.incr(`post:${postId}:views`);

  res.send({
    message: "View added",
    postId,
    totalViews: views,
  });
});


// 🔥 2. Add likes (INCRBY or INCR)
app.post("/post/:id/like", async (req, res) => {
  const postId = req.params.id;

  // INCR → +1 like
  const likes = await client.incr(`post:${postId}:likes`);

  res.send({
    message: "Like added",
    postId,
    totalLikes: likes,
  });
});


// 🔥 3. Bulk likes (INCRBY example)
app.post("/post/:id/like/bulk", async (req, res) => {
  const postId = req.params.id;
  const { count } = req.body;

  // INCRBY → increase by custom number
  const likes = await client.incrBy(`post:${postId}:likes`, count);

  res.send({
    message: "Bulk likes added",
    postId,
    totalLikes: likes,
  });
});


// 🔥 4. Get stats
app.get("/post/:id", async (req, res) => {
  const postId = req.params.id;

  const views = await client.get(`post:${postId}:views`);
  const likes = await client.get(`post:${postId}:likes`);

  res.send({
    postId,
    views: Number(views || 0),
    likes: Number(likes || 0),
  });
});


// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});