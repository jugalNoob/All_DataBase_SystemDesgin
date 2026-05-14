Can we combine HLL + ZSET in one production design?



YES 🔥🔥🔥
This is actually how real production analytics systems are designed.

You combine:

HyperLogLog → unique users

Sorted Set (ZSET) → ranking / total score

Together = Powerful analytics system.

Let’s design it properly 👇

🎯 Problem Statement (Real Production Scenario)

You are building:

E-commerce

Social media

News website

Video platform

You need:

1️⃣ Total clicks per item
2️⃣ Unique users per item
3️⃣ Top 10 trending items
4️⃣ Memory efficient
5️⃣ Real-time

🏗️ Production Design
🔹 1️⃣ Data Structure Design

For each item:

item:{itemId}:hll        → Unique users
trending:items           → ZSET for ranking

🔥 Write Flow (Click Event)

When user clicks item:

Step 1: Add user to HLL
await redis.pfAdd(`item:${itemId}:hll`, userId);


Counts unique users.

Step 2: Increase total click score
await redis.zIncrBy('trending:items', 1, itemId);


Updates ranking.

📊 Read Flow
Get Unique Count
await redis.pfCount(`item:${itemId}:hll`);

Get Top 10 Trending
await redis.zRangeWithScores('trending:items', 0, 9, { REV: true });

🔥 What You Now Have

For each item:

Metric	From
Total clicks	ZSET score
Unique users	HyperLogLog
Ranking	ZSET

This is production-grade.

🧠 Real Example

Imagine product 123:

Metric	Value
Total clicks	10,000
Unique users	7,500
Conversion rate	75%

Now you can compute:

engagement ratio = unique / total


Very powerful analytics 🔥

🚀 Advanced Version (Time-Based Trending)

You can make it more advanced:

Instead of:

trending:items


Use:

trending:items:2026-02-21


Daily leaderboard.

Or hourly:

trending:items:hour:10


Now you can:

Get trending today

Trending this hour

Trending this week

Used by platforms like:

YouTube

Twitter

🧠 Why Not Use Only ZSET?

Because:

If you store every user for uniqueness:

SADD item:123:users userId


Memory explodes for millions of users.

HyperLogLog solves that with ~12KB fixed memory.

💾 Memory Efficiency Example

If 1M users click one item:

Method	Memory
Redis Set	Huge
HyperLogLog	~12KB

Massive difference.

🔥 Architecture Flow
User Click
   ↓
API Server
   ↓
Redis
   ├── PFADD (unique)
   └── ZINCRBY (ranking)


Non-blocking → fast → scalable.

🎯 Interview-Level Answer

“In production, we combine HyperLogLog for approximate unique user counting with Sorted Sets for exact ranking and scoring. This allows us to efficiently compute engagement metrics while maintaining scalable leaderboards.”

That answer = senior system design 🔥

If you want next level:

🔥 Sliding window trending system

🔥 Time-decay ranking algorithm

🔥 Distributed Redis cluster design

🔥 Handling 1M clicks per second

