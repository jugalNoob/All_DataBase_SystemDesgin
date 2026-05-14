app.get("/users", async (req, res) => {

 const page = parseInt(req.query.page) || 1
 const limit = parseInt(req.query.limit) || 10

 const skip = (page - 1) * limit

 const users = await User.find()


   .sort({ createdAt: -1 })
   .skip(skip)
   .limit(limit)

 res.json(users)

})


1️⃣ What is Offset Pagination

Offset pagination means:

skip N records
then return next M records


Formula

skip = (page - 1) × limit


| Page | Limit | Skip |
| ---- | ----- | ---- |
| 1    | 10    | 0    |
| 2    | 10    | 10   |
| 3    | 10    | 20   |






2️⃣ MongoDB Query

Example: page = 2, limit = 10

db.users.find()
.skip(10)
.limit(10)


Explanation

skip first 10 users
return next 10 users

3️⃣ Full Pagination Query
db.users.find()
.sort({ createdAt: -1 })
.skip((page-1)*limit)
.limit(limit)


Example

db.users.find()
.sort({ createdAt: -1 })
.skip(20)
.limit(10)


Meaning

page 3 data

4️⃣ API Design (Node.js Example)

Using Express.js.

app.get("/users", async (req, res) => {

 const page = parseInt(req.query.page) || 1
 const limit = parseInt(req.query.limit) || 10

 const skip = (page - 1) * limit

 const users = await User.find()
   .sort({ createdAt: -1 })
   .skip(skip)
   .limit(limit)

 res.json(users)

})


API call

/users?page=2&limit=10

5️⃣ Response Design (Best Practice)

Good APIs return metadata.

Example

{
 "page":2,
 "limit":10,
 "total":100,
 "data":[]
}


To get total

const total = await User.countDocuments()

6️⃣ Offset Pagination Problem (Interview Trick)

Offset pagination becomes slow for large data.

Example

skip 100000


MongoDB must scan many records.

Problems:

slow queries
high CPU
high memory



7️⃣ Better Solution: Cursor Pagination

Instead of skip:

use last_id


Example

db.users.find({
 _id: { $gt: lastId }
}).limit(10)


Much faster.

8️⃣ Interview Answer (Simple)

If interviewer asks:

How do you design pagination?

Answer:

1. Client sends page and limit
2. Backend calculates skip
3. Query uses skip + limit
4. Return data with metadata


Example

GET /users?page=2&limit=10

9️⃣ Real Backend Architecture
Client
   │
API (Node.js)
   │
Redis Cache (optional)
   │
MongoDB Pagination Query


💡 Pro Interview Tip

Companies like Amazon or Flipkart often ask:

Offset pagination vs cursor pagination