Here are real Netflix / Amazon–style aggregation pipeline designs — the kind used in system design interviews + production analytics systems.

I’ll break it into:

👉 1. Netflix (recommendation + watch history)
👉 2. Amazon (search + orders + revenue analytics)
👉 3. Index + pipeline optimization together
👉 4. Real architecture flow

🎬 1. NETFLIX AGGREGATION PIPELINE DESIGN
🧠 Use case:
“Continue Watching”
“Top Picks for You”
“Trending content”
“Watch time analytics”
🚀 A. Continue Watching Pipeline
Collection:
watch_history {
  userId,
  movieId,
  progress,
  genre,
  updatedAt
}
Query:

👉 “Show continue watching list sorted by last watched”

Aggregation Pipeline:
db.watch_history.aggregate([
  {
    $match: {
      userId: "U1",
      progress: { $lt: 100 }
    }
  },
  {
    $sort: { updatedAt: -1 }
  },
  {
    $limit: 20
  },
  {
    $lookup: {
      from: "movies",
      localField: "movieId",
      foreignField: "_id",
      as: "movie"
    }
  },
  {
    $unwind: "$movie"
  },
  {
    $project: {
      movieId: 1,
      progress: 1,
      "movie.title": 1,
      "movie.genre": 1
    }
  }
])
⚡ Index for this pipeline:
{ userId: 1, updatedAt: -1 }
🧠 Why fast?
$match uses index
$sort is covered by index
$limit reduces workload
🔥 B. Trending Movies Pipeline (Netflix core feature)
Goal:

👉 Find most watched movies in last 7 days

Aggregation:
db.watch_history.aggregate([
  {
    $match: {
      updatedAt: { $gte: new Date(Date.now() - 7*24*60*60*1000) }
    }
  },
  {
    $group: {
      _id: "$movieId",
      watchCount: { $sum: 1 }
    }
  },
  {
    $sort: { watchCount: -1 }
  },
  {
    $limit: 10
  },
  {
    $lookup: {
      from: "movies",
      localField: "_id",
      foreignField: "_id",
      as: "movie"
    }
  }
])
⚡ Index:
{ updatedAt: -1, movieId: 1 }
🛒 2. AMAZON AGGREGATION PIPELINE DESIGN
🚀 A. Order Revenue Analytics
Collection:
orders {
  userId,
  productId,
  category,
  amount,
  country,
  createdAt
}
Query:

👉 “Daily revenue per country”

Pipeline:
db.orders.aggregate([
  {
    $match: {
      createdAt: {
        $gte: new Date("2026-06-01")
      }
    }
  },
  {
    $group: {
      _id: {
        date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        country: "$country"
      },
      totalRevenue: { $sum: "$amount" },
      orderCount: { $sum: 1 }
    }
  },
  {
    $sort: { "_id.date": -1 }
  }
])
⚡ Index:
{ createdAt: -1, country: 1 }
🚀 B. Top Selling Products (Amazon core feature)
db.orders.aggregate([
  {
    $group: {
      _id: "$productId",
      totalSales: { $sum: "$amount" },
      count: { $sum: 1 }
    }
  },
  {
    $sort: { totalSales: -1 }
  },
  {
    $limit: 10
  },
  {
    $lookup: {
      from: "products",
      localField: "_id",
      foreignField: "_id",
      as: "product"
    }
  }
])
⚡ Index:
{ productId: 1 }
🚀 C. Amazon Search + Filter Pipeline
Query:

👉 “Phones in India under ₹20,000”

db.products.aggregate([
  {
    $match: {
      category: "Mobile",
      price: { $lte: 20000 },
      country: "India"
    }
  },
  {
    $sort: { rating: -1 }
  },
  {
    $limit: 20
  }
])
⚡ Index:
{ category: 1, country: 1, price: 1 }
⚡ 3. KEY OPTIMIZATION RULES (VERY IMPORTANT)
✔ Rule 1: Always start with $match

👉 reduces dataset early
👉 uses index

✔ Rule 2: Avoid $group early

❌ BAD:

$group → huge dataset → slow
✔ Rule 3: Use $limit early when possible

👉 Netflix feed uses this heavily

✔ Rule 4: Use $lookup at end

👉 join only small dataset

🧠 4. INDEX + PIPELINE RELATION (INTERVIEW GOLD)
Stage	Uses Index?
$match	YES
$sort	YES (if indexed)
$group	NO
$lookup	NO
$project	NO
🚀 5. REAL SYSTEM ARCHITECTURE
Client Request
     ↓
Node.js API
     ↓
MongoDB Query Planner
     ↓
Index (IXSCAN)
     ↓
Aggregation Pipeline
     ↓
Optional Cache (Redis)
     ↓
Response
🔥 6. FINAL INTERVIEW ANSWER

👉 “Netflix and Amazon use aggregation pipelines combined with carefully designed compound indexes. The pipeline starts with indexed $match to reduce dataset, followed by $group for analytics, $sort for ranking, and $lookup for joins. Indexes optimize filtering and sorting stages, while aggregation handles transformation and insights generation.”