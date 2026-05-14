1️⃣ What this API does

Endpoint:

GET /users?limit=10&cursor=abc123


It returns:

limited users

next cursor for the next request

This is used in large scalable APIs instead of skip() pagination.






2️⃣ Step-by-Step Flow
Step 1 — Read Query Parameters
const limit = parseInt(req.query.limit) || 10
const cursor = req.query.cursor

Example request:

/users?limit=5


Result:

limit = 5
cursor = undefined



If user sends:

/users?limit=5&cursor=650abc


Then

cursor = 650abc



3️⃣ Query Object
let query = {}


Right now it returns all users.


But for cursor pagination you normally add:

if (cursor) {
  query._id = { $gt: cursor }
}


Meaning:

Get users AFTER this cursor



5️⃣ Create Next Cursor
const nextCursor = users.length
  ? users[users.length - 1]._id
  : null


It takes the last user's _id.

Example:

last user id = 5


So:

nextCursor = 5

6️⃣ API Response
{
  "data": [...users],
  "nextCursor": "5"
}


Client now calls:

GET /users?limit=5&cursor=5


Now API returns:

User6
User7
User8
User9
User10

7️⃣ Why Cursor Pagination is Better

❌ Offset pagination

skip(10000).limit(10)


Database must scan 10k rows.

✅ Cursor pagination

_id > lastCursor


Database uses index → very fast.


4️⃣ Fetch Users
const users = await User.find(query)
   .sort({ _id: 1 })
   .limit(limit)


Explanation:


| Operation       | Meaning             |
| --------------- | ------------------- |
| `find(query)`   | get users           |
| `sort({_id:1})` | ascending order     |
| `limit(limit)`  | return only N users |


Example result:

User1 _id=1
User2 _id=2
User3 _id=3
User4 _id=4
User5 _id=5





Cursor pagination is a scalable pagination method 
commonly used in APIs built with Node.js and
 databases like MongoDB. It avoids the performance
  problems of skip used in offset pagination.

1️⃣ What is Cursor Pagination

Instead of using page numbers, the client sends a cursor value (usually the last record’s ID or timestamp).

Flow:

Client → Request first page
Server → Returns 10 records + last cursor
Client → Send cursor to get next records


Example

GET /users?limit=10
GET /users?cursor=65f12abc&limit=10

2️⃣ Why Cursor Pagination is Better

Offset pagination:

skip(100000)


Database must scan 100k records.

Cursor pagination:

_id > lastId


Database jumps directly using the index.

Benefits

✔ faster
✔ scalable
✔ used in large systems


Companies like Amazon and Netflix often use cursor-style pagination.

3️⃣ MongoDB Query Design

First request (no cursor)

db.users.find()
.sort({ _id: 1 })
.limit(10)


Next request

db.users.find({
 _id: { $gt: lastCursor }
})
.sort({ _id: 1 })
.limit(10)


Meaning

Get records after lastCursor

4️⃣ API Design Example

Using Express.js.

app.get("/users", async (req, res) => {

 const limit = parseInt(req.query.limit) || 10
 const cursor = req.query.cursor

 let query = {}

 if (cursor) {
   query._id = { $gt: cursor }
 }

 const users = await User.find(query)
   .sort({ _id: 1 })
   .limit(limit)

 const nextCursor = users.length ? users[users.length-1]._id : null

 res.json({
   data: users,
   nextCursor: nextCursor
 })

})

5️⃣ Example Response
{
 "data":[
   {"name":"Aman"},
   {"name":"Rahul"}
 ],
 "nextCursor":"65f12abc"
}


Client sends:

GET /users?cursor=65f12abc

6️⃣ Cursor Pagination Architecture
Client
   │
   ▼
API (Node.js)
   │
   ▼
MongoDB Query
 _id > lastCursor
   │
   ▼
Return data + nextCursor

7️⃣ Sorting Requirement

Cursor pagination must use indexed field.

Common choices:

_id
createdAt
timestamp


Example

.sort({ createdAt: -1 })

8️⃣ Real Production Example

Instagram-style feed:

GET /posts?limit=10


Response

10 posts
nextCursor = lastPostId


Next request

GET /posts?cursor=lastPostId

9️⃣ Interview Answer (Short)

If interviewer asks:

How do you design scalable pagination?

Answer:

Use cursor pagination.

Instead of skip, the client sends the last record cursor.
The query fetches records greater than the cursor using an index.
This avoids scanning large datasets.
