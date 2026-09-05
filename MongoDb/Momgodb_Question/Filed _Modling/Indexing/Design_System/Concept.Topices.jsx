Here’s a real “System Design: Indexing + Aggregation Pipeline in MongoDB” guide like what is asked in senior Node.js / backend interviews.

I’ll structure it like a real system design discussion:
👉 requirements → design → indexes → aggregation → optimization → scaling

🚀 1. System Design Problem
🧠 Scenario:

Design a system like Amazon / Flipkart analytics dashboard

We need:

Total orders per day
Revenue per city
Top selling products
User purchase history
Real-time filtering (date, city, category)

Data size:

100M+ orders
1M writes/min peak
Heavy read analytics queries
🧱 2. Base MongoDB Schema
orders {
  _id,
  userId,
  productId,
  city,
  amount,
  category,
  createdAt
}
⚡ 3. Indexing Strategy (MOST IMPORTANT)
✔ 1. Primary Query Index (time-based analytics)
db.orders.createIndex({ createdAt: -1 })

👉 used for:

daily reports
time range filtering
✔ 2. City + Time index (very common dashboard filter)
db.orders.createIndex({ city: 1, createdAt: -1 })

👉 used for:

“Revenue in Delhi today”
“Orders by city per day”
✔ 3. Category + Time index
db.orders.createIndex({ category: 1, createdAt: -1 })
✔ 4. Product analytics index
db.orders.createIndex({ productId: 1, createdAt: -1 })
✔ Index Design Rule (interview key point)

👉 Always align index with aggregation $match stage

🔥 4. Aggregation Pipeline Design
📊 A. Daily Revenue Report
Query:

“Get total revenue per day”

db.orders.aggregate([
  {
    $group: {
      _id: {
        $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
      },
      totalRevenue: { $sum: "$amount" },
      totalOrders: { $sum: 1 }
    }
  },
  { $sort: { _id: -1 } }
])
📊 B. Revenue by City
db.orders.aggregate([
  {
    $group: {
      _id: "$city",
      revenue: { $sum: "$amount" }
    }
  },
  { $sort: { revenue: -1 } }
])
📊 C. Top Selling Products
db.orders.aggregate([
  {
    $group: {
      _id: "$productId",
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } },
  { $limit: 10 }
])
📊 D. Filtered Analytics (MOST IMPORTANT REAL CASE)

👉 “Revenue in Mumbai for last 7 days”

db.orders.aggregate([
  {
    $match: {
      city: "Mumbai",
      createdAt: { $gte: ISODate("2026-05-28") }
    }
  },
  {
    $group: {
      _id: null,
      revenue: { $sum: "$amount" },
      orders: { $sum: 1 }
    }
  }
])
⚡ 5. How Index Helps Aggregation
🚀 Step 1: $match stage uses index
{ city: 1, createdAt: -1 }

👉 MongoDB uses IXSCAN instead of scanning 100M docs

🚀 Step 2: Reduces data passed to pipeline

Without index:

Full scan → slow

With index:

Only filtered docs → fast aggregation
🔥 6. Advanced Optimization Tricks
✔ Trick 1: Always put $match first
$match → reduces dataset BEFORE grouping

❌ Wrong:

$group → $match (slow)
✔ Trick 2: Use Covered Index (VERY IMPORTANT)

If query uses only indexed fields:

db.orders.createIndex({ city: 1, amount: 1 })

👉 MongoDB avoids document fetch → faster aggregation

✔ Trick 3: Use Projection early
{
  $project: {
    city: 1,
    amount: 1,
    createdAt: 1
  }
}
✔ Trick 4: Avoid large $group on unfiltered data

❌ Bad:

grouping 100M records

✔ Good:

filter first using index
🧠 7. Real System Design Architecture
Client
  ↓
Node.js API
  ↓
MongoDB Query Layer
  ↓
Indexes (IXSCAN)
  ↓
Aggregation Pipeline
  ↓
Result Cache (optional Redis)
⚡ 8. Scaling Strategy (VERY IMPORTANT IN INTERVIEWS)
✔ 1. Sharding

Shard key options:

city
userId
createdAt (careful)
✔ 2. Pre-aggregation

Instead of real-time:

store daily summaries
daily_sales {
  date,
  city,
  totalRevenue
}
✔ 3. Use Redis caching
dashboard queries cached for 10–60 sec
✔ 4. Background aggregation

Use:

cron jobs
Kafka consumers
🔥 9. Interview Tricky Questions
❓ Why index improves aggregation?

👉 Because $match uses index before pipeline execution

❓ Why aggregation becomes slow even with index?
missing $match
wrong index order
too much data after filter
no compound index match
❓ What is best index for aggregation system?

👉 Always based on:

$match fields + sort fields
❓ Can aggregation use multiple indexes?

👉 Yes, but not efficiently → better to use compound index

🚀 10. Final Senior-Level Summary
✔ Index Layer:
city + time
category + time
product + time
✔ Aggregation Layer:
$match (indexed)
$group (reduce data)
$sort (indexed if possible)
✔ Scaling Layer:
caching (Redis)
pre-aggregation
sharding