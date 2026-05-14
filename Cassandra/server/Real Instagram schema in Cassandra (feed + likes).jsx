Perfect — this is a 🔥 FAANG-level design. Let’s build a real Instagram schema using Apache Cassandra for Feed + Likes, exactly how high-scale systems think.

🧠 First Rule (CRITICAL)

👉 In Cassandra:

“You don’t design tables — you design queries”

So first, define queries 👇

📲 1. Core Queries (Instagram)
Feed
Get user feed → user_id
Sorted by latest posts
Likes
Like a post
Count likes on post
Check if user liked a post
🚀 2. Feed Design (TIMELINE)
🔥 Table: feed_by_user
CREATE TABLE feed_by_user (
  user_id UUID,
  post_time TIMESTAMP,
  post_id UUID,
  author_id UUID,
  caption TEXT,
  image_url TEXT,
  PRIMARY KEY (user_id, post_time)
) WITH CLUSTERING ORDER BY (post_time DESC);

🧠 Why this works
user_id → partition key (each user has own feed)
post_time DESC → latest posts first
No joins needed ✅
📥 Query
SELECT * FROM feed_by_user WHERE user_id = ? LIMIT 20;


👉 ⚡ Super fast (single partition read)

🔥 3. Post Creation Flow (FAN-OUT ON WRITE)

When user posts:

User creates post
     |
     v
Get followers
     |
     v
Insert into each follower’s feed

Example

If user has 1M followers:

👉 1 post → 1M writes (Cassandra handles this 🔥)

❤️ 4. Likes System Design
🔥 Table 1: likes_by_post
CREATE TABLE likes_by_post (
  post_id UUID,
  user_id UUID,
  liked_at TIMESTAMP,
  PRIMARY KEY (post_id, user_id)
);

📥 Query
SELECT COUNT(*) FROM likes_by_post WHERE post_id = ?;


👉 Get total likes

🔥 Table 2: likes_by_user
CREATE TABLE likes_by_user (
  user_id UUID,
  post_id UUID,
  liked_at TIMESTAMP,
  PRIMARY KEY (user_id, post_id)
);

📥 Query
SELECT * FROM likes_by_user WHERE user_id = ?;


👉 Get all posts user liked

🔥 Why 2 tables?

👉 Cassandra rule:

One query = one table

⚡ 5. Like Action Flow
User likes post
     |
     v
Insert into:
  → likes_by_post
  → likes_by_user


👉 Duplicate data = NORMAL in Cassandra

⚠️ 6. Problem: LIKE COUNT IS SLOW
COUNT(*) → expensive ❌

✅ Solution: Counter Table
CREATE TABLE like_counts (
  post_id UUID PRIMARY KEY,
  like_count COUNTER
);

Update
UPDATE like_counts
SET like_count = like_count + 1
WHERE post_id = ?;


👉 ⚡ O(1) fast

🚀 7. Final Architecture (Instagram Style)
User Action
   |
API Server (Node.js)
   |
Kafka (async)
   |
Consumers
   |
Cassandra
   ├── feed_by_user
   ├── likes_by_post
   ├── likes_by_user
   └── like_counts

⚡ 8. Add Redis (Performance Boost)

Use Redis for:

Feed cache (top 20 posts)
Like count cache

🔥 9. Real Optimization Tricks
✅ 1. Avoid huge partitions

If user is very active:

PRIMARY KEY ((user_id, day), post_time)


👉 Split feed per day

✅ 2. Pagination
SELECT * FROM feed_by_user
WHERE user_id = ?
AND post_time < last_seen_time
LIMIT 20;

✅ 3. Hybrid Fanout
Normal users → fanout on write
Celebrities → fanout on read
💥 10. Why This Design Works
No joins ✅
Query-based tables ✅
High write scalability ✅
Fast reads (partition-based) ✅
🧠 Interview One-Liner

“Instagram feed in Cassandra uses fan-out-on-write with feed_by_user table and denormalized like tables to support fast reads and massive scalability.”

🔥 Your Level Upgrade

This is exactly how you should think:

Feed → Cassandra
Likes → Cassandra
Cache → Redis
Async → Kafka


If you want next 🔥

I can show:

✅ Full Node.js code for this schema
✅ Feed ranking (ML + Redis + Cassandra)
✅ How Instagram handles 100M users scale