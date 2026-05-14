📊 Comparison Table

| Type       | Performance | Scalable  | Real-Time Safe | Best For    |
| ---------- | ----------- | --------- | -------------- | ----------- |
| Offset     | ❌ Slow      | ❌ No      | ❌ No           | Admin panel |
| Cursor     | ✅ Fast      | ✅ Yes     | ✅ Yes          | Feeds       |
| Keyset     | ✅ Very Fast | ✅ Yes     | ✅ Yes          | Logs        |
| Time-based | ✅ Good      | ✅ Yes     | ✅ Yes          | Analytics   |
| Hybrid     | ⚖️ Medium   | ⚖️ Medium | ⚖️ Medium      | E-commerce  |



🔥 All Types of Pagination (When to Use + Best Choice)
1️⃣ Offset-Based Pagination (Page & Limit)
📌 Example
GET /users?page=2&limit=10

🔹 Backend Logic
const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 10;
const skip = (page - 1) * limit;

User.find().skip(skip).limit(limit);

✅ When to Use

Small to medium datasets

Admin dashboards

Data rarely changes

Total page count required

❌ Problems

Slow for large data (MongoDB scans & skips)

Bad for real-time systems

Inconsistent results if new data inserted

📊 Performance

Bad for high-scale (e.g., 1M+ records)

2️⃣ Cursor-Based Pagination (Recommended for Production 🚀)

Instead of page number → use last record ID.

📌 Example
GET /users?cursor=65ab21cd

🔹 Backend Logic
const cursor = req.query.cursor;

const query = cursor
  ? { _id: { $gt: cursor } }
  : {};

User.find(query).limit(10).sort({ _id: 1 });

✅ When to Use

Large datasets

Real-time feeds

High-traffic APIs

Infinite scroll

Microservices

💡 Used By

Facebook

Twitter

Instagram

Shopify

🚀 Why Best?

Uses index

No skip scan

Stable

High performance

📊 Performance

Excellent for 1M+ records

3️⃣ Keyset Pagination (Advanced Cursor)

Uses sorted field like createdAt.

📌 Example
GET /orders?lastCreatedAt=2026-02-18T10:00:00Z

Order.find({
  createdAt: { $lt: lastCreatedAt }
})
.limit(10)
.sort({ createdAt: -1 });

✅ When to Use

Time-based data

Logs

Feeds

Notifications

🚀 Best for:

Event systems

Kafka consumers API

Audit logs

4️⃣ Time-Based Pagination

Used when data grows by time.

Example:

GET /logs?from=2026-02-01&to=2026-02-05

✅ When to Use

Log systems

Analytics

Monitoring dashboards

5️⃣ Seek Pagination (ID-based)

Very similar to cursor pagination but more explicit with ID comparison.

GET /products?after_id=1001


Best for:

Ordered datasets

Simple scalable APIs

6️⃣ Hybrid Pagination

Combination:

First few pages → offset

After large data → cursor

Used in:

E-commerce websites

Search results




🎯 BEST Pagination for REST API (Production)
🔥 If you are building scalable system:

👉 Cursor-based or Keyset pagination

Especially for:

Node.js API

MongoDB

High traffic

20k+ users

🚀 For Your Architecture (Node + Redis + Kafka)

You should use:

✅ Cursor Pagination + Redis caching
✅ Index on _id or createdAt
✅ Limit max = 50 or 100
✅ Return nextCursor in response

Example response:

{
  "data": [...],
  "nextCursor": "65ab21cd"
}

🏆 Final Recommendation

| Project Type | Best Pagination |
| ------------ | --------------- |
| Admin Panel  | Offset          |
| E-commerce   | Cursor          |
| Social Feed  | Cursor          |
| Logs         | Keyset          |
| Analytics    | Time-based      |
