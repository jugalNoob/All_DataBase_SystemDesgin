A Redis + Graph-based friend recommendation system is basically how apps like Facebook / Instagram / LinkedIn-style “People You May Know” work at scale.

We’ll build a simple but real interview-grade architecture so you understand how it actually works.

🧠 Goal

Recommend friends using:

Mutual friends (graph logic)
2-hop connections (friends of friends)
Fast lookup using Redis
🏗️ Core Idea (Graph Model)

Each user is a node, friends are edges:

A —— B —— C
 \         /
   \     /
      D

If you are A, recommended users are:

B (direct friend → already connected, ignore)
C, D (friends of friends → recommend)
⚙️ Redis Hybrid Design

We combine:

🔹 1. Redis SET (for adjacency list)
user:1:friends = {2,3,4}
user:2:friends = {1,3}
user:3:friends = {1,2,5}
🔹 2. Graph traversal logic in Node.js

We simulate BFS (2-hop search)

🚀 Architecture
Client
  ↓
Node.js API
  ↓
Redis (SETs for friend lists)
  ↓
Graph logic (2-hop BFS)
  ↓
Recommendation response
🔥 Node.js Implementation (Real API)
const express = require("express");
const { createClient } = require("redis");

const app = express();
app.use(express.json());

const client = createClient();
client.connect();


// 🔹 Add friendship (bidirectional edge)
app.post("/friend", async (req, res) => {
  const { userId, friendId } = req.body;

  await client.sAdd(`user:${userId}:friends`, friendId);
  await client.sAdd(`user:${friendId}:friends`, userId);

  res.send({ message: "Friend added" });
});


// 🔥 FRIEND RECOMMENDATION (GRAPH LOGIC)
app.get("/recommend/:userId", async (req, res) => {
  const userId = req.params.userId;

  // Step 1: get direct friends (1st level)
  const directFriends = await client.sMembers(`user:${userId}:friends`);
  const directSet = new Set(directFriends);

  let recommendations = new Set();

  // Step 2: get friends of friends (2nd level)
  for (let friend of directFriends) {
    const friendsOfFriend = await client.sMembers(`user:${friend}:friends`);

    for (let fof of friendsOfFriend) {
      // ❌ exclude self
      if (fof === userId) continue;

      // ❌ exclude already direct friends
      if (directSet.has(fof)) continue;

      recommendations.add(fof);
    }
  }

  res.send({
    userId,
    recommendations: Array.from(recommendations),
  });
});


// Start server
app.listen(3000, () => {
  console.log("Server running on 3000");
});
🧠 How it works (step-by-step)
Example:
User 1 friends → {2,3}
User 2 friends → {1,4,5}
User 3 friends → {1,5,6}
For User 1:
Step 1: direct friends
{2, 3}
Step 2: friends of friends

From 2 → {4,5}
From 3 → {5,6}

Step 3: remove:
already friends → {2,3}
self → 1
Final result:
{4,5,6}
⚡ Where Redis is used here?

We use Redis for:

Fast friend lookup (O(1))
SET storage (no duplicates)
Scalable distributed access
🔥 Why this is a GRAPH system?

Because:

Users = nodes
Friendships = edges
Recommendation = 2-hop traversal
🚀 Optimization (VERY IMPORTANT for interviews)
❌ Current problem:
Too many Redis calls in loop
🔥 Better approach: Pipeline
const pipeline = client.multi();

or use:

MGET
Lua scripts
Precomputed recommendations
🔥 Production-Grade Upgrade
Option 1: Precomputed Graph (best)
Kafka streams update friendships
Background worker computes recommendations
Store result:
recommend:user:1 = {4,5,6}
Option 2: Graph DB (Neo4j)

Better for deep relationships:

3-hop, 4-hop queries
Weighted relationships
🧠 Interview Answer (gold)

We model users and friendships as a graph where each user is a node and edges represent friendships. Redis stores adjacency lists using SETs. For recommendations, we perform a 2-hop traversal (friends of friends), filter existing connections, and return new nodes. For scalability, this can be optimized using precomputed results or graph databases.