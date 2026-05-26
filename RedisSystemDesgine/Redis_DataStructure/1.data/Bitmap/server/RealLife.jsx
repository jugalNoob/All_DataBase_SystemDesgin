🚀 2️⃣ Real Simple Project (Mini DAU System)

👉 Let’s design a small real-world API like your backend

🏗️ Project Goal
Track daily active users
API:
POST /login → mark active
GET /dau → count users
🧩 Project Structure
project/
 ├── app.js
 ├── redis.js
 └── routes.js

🔹 redis.js
import { createClient } from "redis";

export const redis = createClient();

redis.on("error", (err) => console.log("Redis Error", err));

await redis.connect();

🔹 routes.js
import express from "express";
import { redis } from "./redis.js";

const router = express.Router();

// 📌 Mark user active
router.post("/login", async (req, res) => {
  const { userId } = req.body;

  const today = new Date().toISOString().split("T")[0];
  const key = `active:${today}`;

  await redis.setBit(key, userId, 1);

  res.send("User marked active");
});

// 📌 Get DAU
router.get("/dau", async (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  const key = `active:${today}`;

  const count = await redis.bitCount(key);

  res.json({ dau: count });
});

export default router;

🔹 app.js
import express from "express";
import routes from "./routes.js";

const app = express();
app.use(express.json());

app.use("/", routes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

🔄 Flow (Very Important 🔥)
Client → POST /login
       → Redis SETBIT active:2026-03-27 userId 1

Client → GET /dau
       → Redis BITCOUNT active:2026-03-27
       → return count

🧠 Upgrade This (Your Level 🚀)

Since you're building Kafka + scalable system, next step:

👉 Replace direct Redis write with:

POST /login
   ↓
Kafka Producer
   ↓
Consumer
   ↓
Redis Bitmap update

⚡ Real-World Use Cases You Can Build
Login tracking system
Attendance system
User engagement analytics
Streak system (like Duolingo)
🎯 Interview Line

👉
“I implemented a DAU system using Redis Bitmap where each userId maps to a bit, enabling O(1) updates and extremely memory-efficient analytics.”