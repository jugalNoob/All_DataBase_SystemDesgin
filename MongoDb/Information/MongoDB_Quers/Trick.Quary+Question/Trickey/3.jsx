Here are 25 powerful aggregation tricks in MongoDB from basic → advanced → expert level. These are great interview questions and real backend use-cases.

1️⃣ $match (Filter Data)

Like SQL WHERE.

db.users.aggregate([
 { $match: { age: { $gt: 25 } } }
])


Use case

Filter users age > 25

2️⃣ $project (Select Fields)
db.users.aggregate([
{
 $project:{
   name:1,
   age:1,
   _id:0
 }
}
])

3️⃣ $group (Group Data)
db.users.aggregate([
{
 $group:{
   _id:"$gender",
   total:{ $sum:1 }
 }
}
])

4️⃣ $sort
db.users.aggregate([
 { $sort:{ age:-1 } }
])

5️⃣ $limit
db.users.aggregate([
 { $limit:5 }
])

6️⃣ $skip (Pagination)
db.users.aggregate([
 { $skip:10 },
 { $limit:10 }
])


Backend use:

API pagination

7️⃣ $count
db.users.aggregate([
 { $count:"totalUsers" }
])

8️⃣ $addFields

Add new field.

db.users.aggregate([
{
 $addFields:{
   agePlusTen:{ $add:["$age",10] }
 }
}
])

9️⃣ $lookup (MongoDB JOIN)

Very important interview question.

db.orders.aggregate([
{
 $lookup:{
   from:"users",
   localField:"userId",
   foreignField:"_id",
   as:"user"
 }
}
])

🔟 $unwind

Convert array → multiple documents.

db.orders.aggregate([
 { $unwind:"$items" }
])

1️⃣1️⃣ $push

Create array while grouping.

db.users.aggregate([
{
 $group:{
   _id:"$age",
   names:{ $push:"$name" }
 }
}
])

1️⃣2️⃣ $addToSet

Remove duplicates.

db.users.aggregate([
{
 $group:{
   _id:null,
   uniqueCities:{ $addToSet:"$city" }
 }
}
])

1️⃣3️⃣ $avg

Average calculation.

db.users.aggregate([
{
 $group:{
   _id:null,
   avgAge:{ $avg:"$age" }
 }
}
])

1️⃣4️⃣ $max
db.users.aggregate([
{
 $group:{
   _id:null,
   maxAge:{ $max:"$age" }
 }
}
])

1️⃣5️⃣ $min
db.users.aggregate([
{
 $group:{
   _id:null,
   minAge:{ $min:"$age" }
 }
}
])

1️⃣6️⃣ $sum
db.orders.aggregate([
{
 $group:{
   _id:"$product",
   totalSales:{ $sum:"$price" }
 }
}
])

1️⃣7️⃣ $cond (Condition)
db.users.aggregate([
{
 $project:{
   status:{
     $cond:[
       { $gte:["$age",18] },
       "Adult",
       "Minor"
     ]
   }
 }
}
])

1️⃣8️⃣ $concat

Combine fields.

db.users.aggregate([
{
 $project:{
   full:{
     $concat:["$name","-",{ $toString:"$age"}]
   }
 }
}
])

1️⃣9️⃣ $toUpper
db.users.aggregate([
{
 $project:{
   nameUpper:{ $toUpper:"$name" }
 }
}
])

2️⃣0️⃣ $toLower
db.users.aggregate([
{
 $project:{
   nameLower:{ $toLower:"$name" }
 }
}
])

2️⃣1️⃣ $strLenCP

Find string length.

db.users.aggregate([
{
 $project:{
   nameLength:{ $strLenCP:"$name" }
 }
}
])

2️⃣2️⃣ $filter

Filter array elements.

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

2️⃣3️⃣ $facet (Multiple Pipelines)

Advanced analytics.

db.users.aggregate([
{
 $facet:{
   totalUsers:[{ $count:"count"}],
   avgAge:[{ $group:{ _id:null, avg:{ $avg:"$age"}}}]
 }
}
])

2️⃣4️⃣ $bucket

Create groups.

db.users.aggregate([
{
 $bucket:{
   groupBy:"$age",
   boundaries:[0,18,30,50],
   default:"Other",
   output:{ count:{ $sum:1 }}
 }
}
])

2️⃣5️⃣ $sample

Random documents.

db.users.aggregate([
 { $sample:{ size:3 } }
])


Used in

random recommendations

⭐ Very Powerful Interview Aggregation

Example Top 3 Active Users

db.logs.aggregate([
{
 $group:{
   _id:"$userId",
   actions:{ $sum:1 }
 }
},
{
 $sort:{ actions:-1 }
},
{
 $limit:3
}
])


Used in

analytics
monitoring
user ranking

🎯 Interview Pro Tip

If interviewer asks:

“How does MongoDB aggregation pipeline work?”

Answer simply:

MongoDB processes data step-by-step
using pipeline stages.

match → filter data
group → aggregate data
sort → order results
project → reshape output


Like:

Data → Filter → Transform → Group → Output


✅ Since you are preparing Node.js + MongoDB + Kafka backend interviews, I can also show next:

"10 MongoDB aggregation interview problems with solutions (Amazon / Flipkart style)"

These are very commonly asked backend interview questions.