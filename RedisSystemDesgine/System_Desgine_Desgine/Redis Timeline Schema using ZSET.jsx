Perfect — this is core to Twitter system design and very important for interviews 🚀
Let’s deep dive into Redis Timeline Schema using ZSET (Sorted Set) 👇

🔹 Why Redis ZSET for Timeline?

👉 Timeline needs:

Sorted by time ⏰

Fast insert ⚡

Fast read (latest tweets first)

👉 Redis Sorted Set (ZSET) gives:

✔ Sorted automatically
✔ Score-based ordering
✔ Range queries

🧩 Basic Schema Design
📌 Key Format
timeline:{userId}

📌 Value (ZSET)
ZSET → (score = timestamp, value = tweetId)

🧠 Example

User 101 timeline:

ZADD timeline:101 1710000000 tweet_1
ZADD timeline:101 1710000100 tweet_2
ZADD timeline:101 1710000200 tweet_3

🔍 Stored Internally
Tweet ID	Timestamp (Score)
tweet_3	1710000200
tweet_2	1710000100
tweet_1	1710000000

👉 Automatically sorted ✅

🔄 Read Timeline (Most Important)
🔥 Get latest tweets
ZREVRANGE timeline:101 0 9


👉 Returns:

Latest 10 tweets

In descending order (newest first)

📌 Pagination
ZREVRANGE timeline:101 10 19


👉 Next page

🔄 Write Flow (Fan-out on Write)

When user posts tweet:

ZADD timeline:follower1 timestamp tweetId
ZADD timeline:follower2 timestamp tweetId


👉 Push to all followers

⚡ Optimization Techniques (Interview Gold)
🔹 1️⃣ Limit Timeline Size

👉 Avoid infinite growth

ZREMRANGEBYRANK timeline:101 0 -1001


✔ Keep only latest 1000 tweets

🔹 2️⃣ Use Tweet ID + Fetch Data Separately

👉 Don’t store full tweet in Redis ❌

✔ Store only tweetId
✔ Fetch details from DB or cache

🔹 3️⃣ Cache Tweet Object Separately
tweet:{tweetId} → JSON

🔹 4️⃣ Hybrid Strategy

Normal users → fan-out on write

Celebrities → fan-in on read

🔥 Handling Celebrity Problem

👉 Don’t push to millions of followers ❌

Instead:

Store tweets in author timeline

Merge during read

🧠 Full Data Model
timeline:{userId} → ZSET (tweetId, timestamp)

tweet:{tweetId} → JSON (content, likes, etc.)

⚠️ Edge Cases
❌ Duplicate tweets

👉 Use same tweetId → Redis handles uniqueness

❌ Memory overflow

👉 Trim timeline

❌ Hot key

👉 Use Redis cluster + sharding

🚀 Example (End-to-End)
User posts tweet:
ZADD timeline:201 1710000300 tweet_10
ZADD timeline:202 1710000300 tweet_10

User reads timeline:
ZREVRANGE timeline:201 0 9


👉 Get tweetIds → fetch tweet data

🔥 Perfect Interview Answer

👉 Say this:

“I would use Redis Sorted Sets where each user’s timeline is stored as a ZSET with timestamp as score and tweetId as value, allowing efficient insertion and retrieval of recent tweets using ZREVRANGE, with size limits and hybrid fan-out strategies for scalability.”

🧠 Pro-Level Add-ons

Use ZUNIONSTORE for merging timelines (fan-in)

Use pipeline for bulk writes

Use TTL + refresh for inactive users

🎯 One-Line Memory Trick

👉 “ZSET = timeline sorted by time”

If you want next level 🚀

I can give: