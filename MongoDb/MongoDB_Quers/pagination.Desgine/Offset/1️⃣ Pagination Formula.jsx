1️⃣ Pagination Formula
skip = (page - 1) × limit


This calculates how many records to skip.

2️⃣ Page Calculations

If limit = 10


| Page | Calculation | Skip | Result           |
| ---- | ----------- | ---- | ---------------- |
| 1    | (1-1) × 10  | 0    | first 10 records |
| 2    | (2-1) × 10  | 10   | records 11-20    |
| 3    | (3-1) × 10  | 20   | records 21-30    |
| 4    | (4-1) × 10  | 30   | records 31-40    |


So yes 👍

page 1 → (1-1)*10 = 0
page 2 → (2-1)*10 = 10
page 3 → (3-1)*10 = 20

3️⃣ Example API Calls

First page

GET /users?page=1&limit=10


Query executed:

skip(0)
limit(10)


Second page

GET /users?page=2&limit=10


Query:

skip(10)
limit(10)


Third page

GET /users?page=3&limit=10


Query:

skip(20)
limit(10)

4️⃣ Why .sort() is Important

Your code:

.sort({ createdAt: -1 })


Meaning:

latest users first


Without sorting, pagination may return random order.

5️⃣ Better Production Version

Add total count.

app.get("/users", async (req, res) => {

 const page = parseInt(req.query.page) || 1
 const limit = parseInt(req.query.limit) || 10
 const skip = (page - 1) * limit

 const users = await User.find()
   .sort({ createdAt: -1 })
   .skip(skip)
   .limit(limit)

 const total = await User.countDocuments()

 res.json({
   page,
   limit,
   total,
   data: users
 })

})


Response example

{
 "page":2,
 "limit":10,
 "total":120,
 "data":[]
}

6️⃣ Interview Tip ⚡

If interviewer asks:

Why offset pagination can be slow?

Answer:

Because skip forces the database to scan skipped rows.
For large datasets (millions of records) it becomes slow.


Better solution:

Cursor pagination
