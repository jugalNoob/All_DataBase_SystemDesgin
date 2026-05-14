🚀 3️⃣ Real Simple Project → Leaderboard API
🏗️ Goal
Track user scores
Show Top players
🔹 APIs
POST /score → update score
GET /top → top 10 users
GET /rank/:user → user rank
🔹 Example Code
// Add / update score
app.post("/score", async (req, res) => {
  const { userId, score } = req.body;

  await redis.zIncrBy("game:leaderboard", score, userId);

  res.send("Score updated");
});

// Top 10 users
app.get("/top", async (req, res) => {
  const top = await redis.zRange("game:leaderboard", 0, 9, { REV: true });

  res.json(top);
});

// User rank
app.get("/rank/:user", async (req, res) => {
  const rank = await redis.zRevRank("game:leaderboard", req.params.user);

  res.json({ rank });
});

🔄 Flow
User plays game → score update
        ↓
POST /score
        ↓
Redis ZSET (sorted automatically)
        ↓
GET /top → Top players instantly ⚡

🧠 Real Projects Where ZSET is Used