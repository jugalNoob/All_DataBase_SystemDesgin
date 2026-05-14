Good instinct starting without cache first—that’s exactly how strong system design answers are built. Let’s turn this into a clean, interview-level backend design for:
👉 Search API + Indexing + Pagination + Query Schema
I’ll structure it like a real system you’d build in Node.js + MongoDB / SQL.

🔥 1. Problem Definition (always start here)
You are designing:


Search API (e.g. products, users, posts)


Supports:


keyword search


filters


sorting


pagination




Must scale later (but now: no cache)



🧠 2. High-Level Architecture
Client (Frontend)
      ↓
API Gateway / Load Balancer
      ↓
Search Service (Node.js)
      ↓
Database (MongoDB / PostgreSQL)
      ↓
Search Index (DB index / Elastic later)


⚙️ 3. API Design (REST)
✅ Basic Search API
GET /api/v1/search

✅ Query Params
?q=iphone
&page=1
&limit=10
&sort=price_desc
&category=mobile
&minPrice=10000
&maxPrice=80000


🧩 Example Full Request
GET /api/v1/search?q=iphone&page=2&limit=5&sort=price_desc&category=mobile


🧱 4. Request Flow (Step-by-step)


User hits API


Validate query params


Build DB query dynamically


Execute query with index


Apply pagination


Return structured response



🗃️ 5. Database Schema Design
✅ Example: Product Schema (MongoDB)
{
  _id: ObjectId,
  name: "iPhone 14",
  description: "Apple mobile",
  category: "mobile",
  price: 70000,
  rating: 4.5,
  createdAt: ISODate
}


🚀 6. Index Design (VERY IMPORTANT)
Without index → ❌ Full scan (slow)
With index → ✅ Fast search
✅ Create Indexes
db.products.createIndex({ name: "text", description: "text" }) // text search
db.products.createIndex({ category: 1 })
db.products.createIndex({ price: 1 })
db.products.createIndex({ createdAt: -1 })

👉 This is your search engine (basic version)

🔍 7. Query Building Logic (Core Backend Logic)
Node.js Example:
const buildQuery = (params) => {
  let query = {}

  // keyword search
  if (params.q) {
    query.$text = { $search: params.q }
  }

  // filters
  if (params.category) {
    query.category = params.category
  }

  if (params.minPrice || params.maxPrice) {
    query.price = {}
    if (params.minPrice) query.price.$gte = Number(params.minPrice)
    if (params.maxPrice) query.price.$lte = Number(params.maxPrice)
  }

  return query
}


📄 8. Pagination Design (CRITICAL)
❌ Bad Approach (skip for huge data)
skip = (page - 1) * limit

✅ For now (acceptable without cache)
const page = Number(req.query.page) || 1
const limit = Number(req.query.limit) || 10
const skip = (page - 1) * limit


🔥 Query Execution
const results = await Product.find(query)
  .sort(sortOption)
  .skip(skip)
  .limit(limit)


📊 9. Sorting
const sortMap = {
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  newest: { createdAt: -1 }
}

const sortOption = sortMap[req.query.sort] || { createdAt: -1 }


📦 10. Response Design (IMPORTANT)
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 2,
    "limit": 5,
    "total": 100,
    "totalPages": 20
  }
}


⚠️ 11. Things You Might Miss (I’ll Add)
✅ Input Validation


limit max cap (e.g. max 100)


prevent negative page



✅ Rate Limiting


prevent abuse



✅ Projection (IMPORTANT for performance)
.select("name price category")


✅ Count Query (for pagination)
const total = await Product.countDocuments(query)


✅ Edge Cases


empty results


invalid filters


large page number



🔥 12. Real Interview Upgrade Points
If interviewer pushes:
🔹 Problem: skip is slow for large data
👉 Solution:


Cursor-based pagination


GET /api/v1/search?cursor=abc123


🔹 Problem: DB text search limited
👉 Solution:


Move to:


Elasticsearch


OpenSearch





🔹 Problem: High traffic
👉 Later add:


Redis cache


CDN


query caching



🧠 13. Final Mental Model
Think like this:
Search API =
    Query Builder
  + Index Strategy
  + Pagination Strategy
  + Response Structure
  + Performance Optimizations