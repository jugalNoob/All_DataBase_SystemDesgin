Designing pagination for 100 million records is a classic backend system design interview question when using technologies like Node.js and MongoDB. The key idea is to avoid heavy database scans and use scalable patterns.

1️⃣ Basic Problem

If you use offset pagination:

db.posts.find()
.sort({ createdAt:-1 })
.skip(10000000)
.limit(10)


Problem:

Database scans 10 million rows
very slow query
high CPU and memory usage


This is why large systems avoid offset pagination.

2️⃣ Scalable Solution

Use cursor / keyset pagination.

Query example:

db.posts.find({
  createdAt: { $lt: lastTimestamp }
})
.sort({ createdAt:-1 })
.limit(10)


Meaning:

Get next posts older than lastTimestamp


This works fast because index jumps directly to the position.

3️⃣ Database Index

You must create an index:

db.posts.createIndex({ createdAt:-1 })


Why?

Index allows fast lookup
without scanning entire collection

4️⃣ API Design

Example API:

GET /posts?limit=10
GET /posts?cursor=2026-03-12T10:10:00


Response:

{
 "data":[...],
 "nextCursor":"2026-03-12T10:00:00"
}

5️⃣ Node.js API Example

Using Express.js.

app.get("/posts", async (req,res)=>{

 const limit = parseInt(req.query.limit) || 10
 const cursor = req.query.cursor

 let query = {}

 if(cursor){
   query.createdAt = { $lt:new Date(cursor) }
 }

 const posts = await Post.find(query)
   .sort({ createdAt:-1 })
   .limit(limit)

 const nextCursor =
   posts.length ? posts[posts.length-1].createdAt : null

 res.json({
   data:posts,
   nextCursor
 })

})

6️⃣ Production Architecture

For 100M records, real systems add caching.

Client
   │
   ▼
CDN
   │
   ▼
API Gateway
   │
   ▼
Node.js API
   │
   ├── Redis Cache
   │
   ▼
MongoDB (Indexed Query)

7️⃣ Redis Optimization

Use Redis for caching popular pages.

Example:

cache:posts:firstPage


Benefits:

faster response
reduce database load

8️⃣ Data Partitioning

For huge datasets:

shard by userId
or
shard by time


MongoDB sharding example:

Shard key → createdAt


This distributes load across servers.

9️⃣ Interview Explanation (Simple)

Good answer:

For very large datasets like 100M records,
I avoid offset pagination because skip scanning is slow.

I use cursor pagination based on indexed fields like createdAt or _id.

The API returns the last cursor which the client sends for the next page.

I also add Redis caching for popular queries and database indexing for fast lookup.

🔟 Real Systems Using This Design

Large platforms like:

Instagram

Twitter

LinkedIn

use cursor/keyset pagination for feeds with millions of records.

✅ If you'd like, I can also show “Top 10 pagination mi