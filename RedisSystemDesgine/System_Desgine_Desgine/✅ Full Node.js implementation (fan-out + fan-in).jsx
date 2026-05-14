Perfect — now let’s build a real interview-level Node.js implementation for Fan-out + Fan-in (Hybrid Feed System) 🚀
I’ll keep it clean, practical, and production-style.

🔹 1️⃣ Tech Stack

Node.js (API)

Redis (cache)

MongoDB (DB)

Kafka (async events)

🧩 2️⃣ Redis Schema
feed:{userId}        → ZSET (postId, timestamp)   // fan-out
posts:{userId}       → ZSET (postId, timestamp)   // author posts
post:{postId}        → JSON                       // post data
followers:{userId}   → SET                        // followers list

🧩 3️⃣ Config (Celebrity Threshold)
const CELEBRITY_THRESHOLD = 100000; // 100k followers

🔹 4️⃣ POST API (Write Flow)

👉 Hybrid logic here

const redis = require('./redis');
const kafka = require('./kafka');
const Post = require('./models/Post');

async function createPost(userId, content) {
    const timestamp = Date.now();
    const postId = `post:${userId}:${timestamp}`;

    // 1️⃣ Store in DB
    await Post.create({ userId, content, timestamp });

    // 2️⃣ Store post data in Redis
    await redis.set(`post:${postId}`, JSON.stringify({ userId, content, timestamp }));

    // 3️⃣ Store in author's posts
    await redis.zadd(`posts:${userId}`, timestamp, postId);

    // 4️⃣ Send event to Kafka
    await kafka.send({
        topic: 'new_post',
        message: { userId, postId, timestamp }
    });

    return { postId };
}

🔹 5️⃣ Kafka Consumer (Fan-Out Worker)

👉 Only for normal users

async function fanOutWorker(message) {
    const { userId, postId, timestamp } = message;

    // Get followers
    const followers = await redis.smembers(`followers:${userId}`);

    // Check follower count
    if (followers.length > CELEBRITY_THRESHOLD) {
        console.log('Celebrity → skip fan-out');
        return;
    }

    // Push to each follower feed
    const pipeline = redis.pipeline();

    followers.forEach(followerId => {
        pipeline.zadd(`feed:${followerId}`, timestamp, postId);
        pipeline.zremrangebyrank(`feed:${followerId}`, 0, -1001); // keep 1000 posts
    });

    await pipeline.exec();
}

🔹 6️⃣ GET FEED API (Read Flow)

👉 Hybrid read (fan-out + fan-in)

async function getFeed(userId) {
    // 1️⃣ Try cache (fan-out data)
    let feed = await redis.zrevrange(`feed:${userId}`, 0, 19);

    if (feed.length > 0) {
        return fetchPosts(feed);
    }

    // 2️⃣ Cache miss → fan-in
    console.log('Cache miss → fan-in');

    // Get followings
    const followings = await redis.smembers(`following:${userId}`);

    let allPosts = [];

    for (let followee of followings) {
        const posts = await redis.zrevrange(`posts:${followee}`, 0, 5);
        allPosts.push(...posts);
    }

    // 3️⃣ Sort by timestamp
    allPosts.sort((a, b) => extractTime(b) - extractTime(a));

    const topPosts = allPosts.slice(0, 20);

    // 4️⃣ Cache result (important)
    const pipeline = redis.pipeline();
    topPosts.forEach(postId => {
        const ts = extractTime(postId);
        pipeline.zadd(`feed:${userId}`, ts, postId);
    });
    await pipeline.expire(`feed:${userId}`, 60); // TTL + jitter recommended
    await pipeline.exec();

    return fetchPosts(topPosts);
}

🔹 7️⃣ Helper Functions
function extractTime(postId) {
    return Number(postId.split(':')[2]);
}

async function fetchPosts(postIds) {
    const pipeline = redis.pipeline();

    postIds.forEach(id => {
        pipeline.get(`post:${id}`);
    });

    const results = await pipeline.exec();

    return results.map(r => JSON.parse(r[1]));
}

🔹 8️⃣ Redis Lock (Avoid Cache Breakdown)
async function getFeedWithLock(userId) {
    const lockKey = `lock:feed:${userId}`;

    const lock = await redis.set(lockKey, '1', 'NX', 'EX', 5);

    if (lock) {
        const data = await getFeed(userId);
        await redis.del(lockKey);
        return data;
    } else {
        // Wait and retry
        await new Promise(r => setTimeout(r, 50));
        return getFeed(userId);
    }
}

🔥 9️⃣ Flow Summary
🟢 Write (Post)
User → API → DB → Kafka → Worker → Redis feed (fan-out)

🔵 Read (Feed)
User → Redis (hit) ✅
      ↓ miss
   Fan-in → merge → cache → return

⚠️ 10️⃣ Production Enhancements

Add NodeCache (L1 cache)

Add jitter TTL

Use Redis Cluster

Batch Kafka messages

Use ZUNIONSTORE for merging

🔥 Perfect Interview Answer

👉 Say this:

“I would implement a hybrid feed system in Node.js where posts are stored in MongoDB and Redis. For normal users, I use fan-out via Kafka consumers to push posts into follower feeds (Redis ZSET), while for celebrities I use fan-in by merging posts at read time. I also use Redis pipelines, TTL with jitter, and distributed locks to handle scale and cache consistency.”

🎯 One-Line Memory Trick

👉 “Write → push (fan-out), Read → pull (fan-in)”

🚀 If you want next level

I can give:

✅ How to handle 10M followers (celebrity deep dive)
✅ Redis cluster + sharding strategy
✅ Real FAANG follow-up questions