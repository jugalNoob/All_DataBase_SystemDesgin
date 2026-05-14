Great 👍 Since you are preparing backend + Node.js interviews, these advanced queries in MongoDB are very useful. I’ll show real interview questions + trick queries + backend use cases.

1️⃣ Find Duplicate Records (Very Common Interview Question)

Find duplicate emails.

db.users.aggregate([
{
 $group:{
   _id:"$email",
   count:{ $sum:1 }
 }
},
{
 $match:{ count:{ $gt:1 } }
}
])


Explanation

group by email
count users
return email if count > 1

2️⃣ Find Top 5 Highest Salary
db.employees.find()
.sort({ salary:-1 })
.limit(5)
db.manapis.find().sort({age:-1}).limit(10)

Meaning

sort descending
take first 5

3️⃣ Find Second Highest Salary

Interview trick.

db.employees.find()
.sort({salary:-1})
.skip(1)
.limit(1)

4️⃣ SQL JOIN in MongoDB

In SQL:

SELECT * FROM orders
JOIN users


In MongoDB use $lookup

db.orders.aggregate([
{
 $lookup:{
   from:"users",
   localField:"userId",
   foreignField:"_id",
   as:"userInfo"
 }
}
])


This is very important backend query.

5️⃣ Count Documents by Category

Example: products by category

db.products.aggregate([
{
 $group:{
   _id:"$category",
   total:{ $sum:1 }
 }
}
])


Output

Electronics → 50
Clothes → 20

6️⃣ Find Average Salary
db.employees.aggregate([
{
 $group:{
   _id:null,
   avgSalary:{ $avg:"$salary" }
 }
}
])

7️⃣ Add New Field in Query

Example: classify users.

db.users.aggregate([
{
 $addFields:{
   ageType:{
     $cond:[
       { $gte:["$age",18] },
       "Adult",
       "Minor"
     ]
   }
 }
}
])

8️⃣ Pagination Query (Backend API)

Used in Node.js APIs.

db.users.find()
.skip(10)
.limit(10)


Meaning

page 2 data

9️⃣ Count Total Documents
db.users.countDocuments()


Used in

API pagination
dashboard metrics

🔟 Match + Group + Sort (Advanced)

Find most common age.

db.users.aggregate([
{
 $group:{
   _id:"$age",
   total:{ $sum:1 }
 }
},
{
 $sort:{ total:-1 }
}
])

1️⃣1️⃣ Find Users Created Today
db.users.find({
 createdAt:{
   $gte:new Date("2026-03-12T00:00:00Z")
 }
})

1️⃣2️⃣ String Length Query
db.users.aggregate([
{
 $project:{
   nameLength:{ $strLenCP:"$name" }
 }
}
])

1️⃣3️⃣ Convert Number → String
db.users.aggregate([
{
 $project:{
   ageString:{ $toString:"$age" }
 }
}
])

1️⃣4️⃣ Filter Array Data
db.orders.aggregate([
{
 $project:{
   items:{
     $filter:{
       input:"$items",
       as:"item",
       cond:{ $gt:["$$item.price",100] }
     }
   }
 }
}
])

1️⃣5️⃣ Remove Duplicate Values
db.users.aggregate([
{
 $group:{
   _id:"$email"
 }
}
])

🔥 Advanced Query (Real Backend System)

Example: top active users

db.logs.aggregate([
{
 $group:{
   _id:"$userId",
   totalActions:{ $sum:1 }
 }
},
{
 $sort:{ totalActions:-1 }
},
{
 $limit:5
}
])




db.manapis.aggregate([
  { $match: { gender: "male" } },
  { $project: { fullname: { $toUpper: "$name" } } },
  { $limit: 5 }
])



Used in

analytics
monitoring
user activity tracking

🎯 Very Common MongoDB Interview Questions

Interviewers ask:

1️⃣ Difference
find()
vs
aggregate()

2️⃣ Difference
$push
vs
$addToSet

3️⃣ How to implement
pagination

4️⃣ How to implement
SQL join

5️⃣ How to find
duplicate records

⭐ Pro Tip (For Your Backend Project)

Since you are already working with:

Node.js API

Redis caching

Kafka event system

MongoDB database

A strong interview project architecture:

Client
   │
API (Node.js)
   │
Redis Cache
   │
MongoDB
   │
Kafka Event Queue
   │
Analytics / Elasticsearch


This is very impressive in backend interviews.

✅ If you want, I can also show 25 MongoDB aggregation tricks that even many senior developers don’t know (very powerful for interviews).