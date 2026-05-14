🧩 2️⃣ Simple Code (Understand First)
import { createClient } from "redis";

const client = createClient();
await client.connect();

// Add users with score
await client.zAdd("leaderboard", [
  { score: 100, value: "user1" },
  { score: 200, value: "user2" },
  { score: 150, value: "user3" }
]);

// Get top users
const top = await client.zRange("leaderboard", 0, -1, { REV: true });
console.log(top); // [ 'user2', 'user3', 'user1' ]

// Get rank of user
const rank = await client.zRevRank("leaderboard", "user3");
console.log(rank); // 1

// Increment score
await client.zIncrBy("leaderboard", 50, "user1");

🧠 What’s happening?
Before:
user1 → 100
user2 → 200
user3 → 150

After increment:
user1 → 150


👉 Sorted automatically again