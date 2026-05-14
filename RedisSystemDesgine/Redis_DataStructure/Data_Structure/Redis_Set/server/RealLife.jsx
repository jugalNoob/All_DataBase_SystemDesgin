🚀 2️⃣ Real Simple Project → “Like System”
🏗️ Goal
Users like/unlike a post
Avoid duplicate likes
Count total likes
🔹 APIs
✅ Like Post
POST /like

await redis.sAdd(`post:${postId}:likes`, userId);

❌ Unlike Post
await redis.sRem(`post:${postId}:likes`, userId);

❤️ Total Likes
GET /likes/:postId

const count = await redis.sCard(`post:${postId}:likes`);

🔍 Check if User Liked
await redis.sIsMember(`post:${postId}:likes`, userId);

🔄 Flow
User clicks ❤️
      ↓
POST /like
      ↓
Redis SET → sAdd
      ↓
No duplicates ✅
      ↓
sCard → total likes