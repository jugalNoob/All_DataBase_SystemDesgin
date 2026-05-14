Keyset pagination is the most scalable pagination design used in large systems built with Node.js and databases like MongoDB. It is commonly used for feeds, timelines, and activity logs.

1️⃣ What is Keyset Pagination

Keyset pagination uses a sorted indexed column to fetch the next records.

Instead of:

skip 100000


It uses:

createdAt < lastSeenTime


Meaning:

get next records after the last record

2️⃣ Example Dataset
PostID   createdAt
1        10:00
2        10:01
3        10:02
4        10:03
5        10:04

3️⃣ First Request

API call

GET /posts?limit=3


Query

db.posts.find()
.sort({ createdAt:-1 })
.limit(3)


Result

10:04
10:03
10:02


Last key

10:02

4️⃣ Second Request

Client sends:

GET /posts?cursor=10:02


Query

db.posts.find({
 createdAt:{ $lt:"10:02" }
})
.sort({ createdAt:-1 })
.limit(3)


Result

10:01
10:00

5️⃣ Required Index

Keyset pagination requires an index.

db.posts.createIndex({ createdAt:-1 })


Why?

database jumps directly to position
no full scan

6️⃣ Node.js API Design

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

7️⃣ Keyset Pagination Architecture
Client
   │
   ▼
API (Node.js)
   │
   ▼
Query with keyset
createdAt < cursor
   │
   ▼
MongoDB (Indexed)

8️⃣ Why Keyset is Faster

Offset pagination:

skip 100000


Database scans 100k rows.

Keyset pagination:

createdAt < cursor


Database uses index jump.

Performance

O(N) → offset
O(log N) → keyset

9️⃣ Real Systems Using Keyset

Large platforms use keyset pagination:

Instagram

Twitter

LinkedIn

Used for:

timeline feeds
activity logs
notifications

🔟 Interview Answer (Perfect)

If interviewer asks:

What is keyset pagination?

Answer:

Keyset pagination retrieves the next set of records
using the last seen value of a sorted indexed column
instead of using offset and skip.

This avoids scanning large datasets and improves performance.


✅ If you want, I can also show “advanced keyset pagination with multiple sorting fields (very common senior backend interview question)”.