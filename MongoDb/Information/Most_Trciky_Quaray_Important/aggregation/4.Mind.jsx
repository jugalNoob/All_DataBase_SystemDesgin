Perfect — these are the kind of real-world MongoDB + API design questions that actually get asked in interviews (especially for backend / Node.js roles). I’ll give you practical scenarios + what interviewer expects 👇

🔥 10 Real-World API Questions (MongoDB Focus)
1️⃣ Pagination API with Total Count
❓ Question:

Design API:

GET /users?page=1&limit=10

✅ Expectation:
Use .find + countDocuments OR $facet
💡 Key points:
Avoid large .skip()
Consider cursor-based pagination
2️⃣ Top N Users (Leaderboard API)
❓ Question:
GET /top-users

✅ Expectation:
[
  { $sort: { score: -1 } },
  { $limit: 10 }
]

💡 Real use:
Gaming leaderboard
Ranking system
3️⃣ Group Users by Age
❓ Question:
GET /users/age-groups

✅ Expectation:
Use $group or $bucket
{
  $group: {
    _id: "$age",
    count: { $sum: 1 }
  }
}

4️⃣ Search API with Filters
❓ Question:
GET /users?age=25&city=Delhi

✅ Expectation:
Use $match
{ $match: { age: 25, city: "Delhi" } }

💡 Pro:
Dynamic query building in Node.js
5️⃣ User + Orders API (JOIN)
❓ Question:
GET /users-with-orders

✅ Expectation:
Use $lookup
{
  $lookup: {
    from: "orders",
    localField: "_id",
    foreignField: "userId",
    as: "orders"
  }
}

6️⃣ Total Revenue per User
❓ Question:
GET /revenue-per-user

✅ Expectation:
[
  { $group: {
      _id: "$userId",
      total: { $sum: "$amount" }
  }}
]

7️⃣ Dashboard API (Multiple Data in One)
❓ Question:
GET /dashboard

✅ Expectation:

Use $facet

{
  $facet: {
    totalUsers: [{ $count: "count" }],
    activeUsers: [{ $match: { active: true } }, { $count: "count" }]
  }
}

8️⃣ Remove Duplicate Users
❓ Question:

Find unique emails

✅ Expectation:
{
  $group: {
    _id: "$email"
  }
}


OR

{ $addToSet: "$email" }

9️⃣ Transform API Response
❓ Question:

Format API output

✅ Expectation:

Use $project

{
  $project: {
    name: 1,
    isAdult: { $gt: ["$age", 18] }
  }
}

🔟 Nested Array Processing (Orders inside User)
❓ Question:

Each user has multiple orders → calculate total

✅ Expectation:

Use $unwind + $group

[
  { $unwind: "$orders" },
  { $group: {
      _id: "$_id",
      total: { $sum: "$orders.amount" }
  }}
]

🚀 Bonus (Very Important Interview Question)
1️⃣1️⃣ Infinite Scroll API (FAANG Level)
❓ Question:

Avoid .skip()

✅ Expectation:
db.users.find({
  _id: { $gt: lastId }
}).limit(10)


👉 Used in:

Instagram
Twitter
🧠 How Interviewer Evaluates You

They check if you know:

When to use $match vs .find
When to use $group
When NOT to use $lookup (performance)
Pagination strategy
Index usage
🔥 Final Pro Answer (Say This in Interview)

👉
“In real-world APIs, I use .find() for simple queries, aggregation for analytics and joins, $facet for multi-result APIs like dashboards, and cursor-based pagination for scalability.”