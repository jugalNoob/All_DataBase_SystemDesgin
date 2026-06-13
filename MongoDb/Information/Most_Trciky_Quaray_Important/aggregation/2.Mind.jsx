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


db.manapis.aggregate([{$project:{_id:0,name:1,age:1}},{$sort:{age:-1}},{$skip:1},{$limit:1}])


Meaning

sort descending
take first 5

3️⃣ Find Second Highest Salary

Interview trick.

db.employees.find()
.sort({salary:-1})
.skip(1)
.limit(1)

db.manapis.find().sort({age:-1}).skip(1).limit(1)
db.manapis.aggregate([{$project:{_id:0,name:1,age:1}},{$sort:{age:-1}},{$skip:1},{$limit:1}])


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

db.manapis.aggregate([
  {
    $group: {
      _id: "$name",
      count: { $sum: 1 }
    }
  }
])


6️⃣ Find Average Salary
db.manapis.aggregate([
  {
    $group: {
      _id: null,
      count: { $avg: '$age' }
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
db.manapis.find().sort({age:1}).skip(10).limit(10)
db.manapis.find().sort({age:1}).skip(0).limit(10)

Meaning

page 2 data

9️⃣ Count Total Documents


db.users.countDocuments()


Used in

API pagination

dashboard metrics


🔟 Match + Group + Sort (Advanced)


Find most common age.




db.manapis.aggregate([
  { $match: { age: { $gt: 18 } } },
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  },
  {
    $sort: {
      count: -1
    }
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

db.manapis.aggregate([{$project:{string:
  {$strLenCP:'$name'}}}])

db.manapis.aggregate([{$project:{ 
  fund:{$cond:{ if:{$gt:['$age' ,18]} ,
  then:{$strLenCP:'$name'} ,else:0 }} }}])



1️⃣3️⃣ Convert Number → String


db.manapis.aggregate([{$project:
  {string:
  {$toString:'$age'}}}])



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



1️⃣5️⃣ Remove Duplicate age Values


db.manapis.aggregate([  /// Remover 
{
  $group:{
    _id:null,
    ages:{
      $addToSet:"$age"
    }
  }
}
])
{
  _id:null,
  ages:[20,25,30]
}

Unique values in a single array.


:::::::::::::::::::::::::::::::::::::::::::::
Difference
Using _id: "$age"
db.users.aggregate([
{
  $group:{
    _id:"$age"
  }
}
])

Output:

[
  { _id: 20 },
  { _id: 25 },
  { _id: 30 }
]

Unique values as separate documents.



db.manapis.aggregate([
{
 $group:{
   _id:"$age"
 }
}
])


$push      → Keeps duplicates
$addToSet  → Removes duplicates
$group _id → Creates groups based on unique values

:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

🔥 Advanced Query (Real Backend System)



Example: top active users ----::: -------

db.manapis.aggregate([
  { $match: { status: "Active" } },
  { $sort: { age: -1 } },
  { $limit: 5 },
  {
    $project: {
      _id: 0,
      name: 1,
      age: 1,
      status: 1
    }
  }
])


:::: most common age active age  :::::::::::::::


db.manapis.aggregate([
  { $match: { status: "Active" } },
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  },
  {
    $sort: {
      count: -1
    }
  },
  {
    $limit: 5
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