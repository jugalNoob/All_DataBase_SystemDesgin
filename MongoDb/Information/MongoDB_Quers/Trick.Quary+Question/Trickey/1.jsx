If an interviewer asks about queries in MongoDB, they usually test basic → intermediate → advanced aggregation tricks. Below is a structured list you can remember for interviews.

1️⃣ Basic Queries (Very Common)
Find all documents
db.manapis.find()

Find with condition
db.manapis.find({ age: 25 })

Multiple condition
db.manapis.find({ age: { $gt: 20 } })

AND condition


db.manapis.find({
  age: { $gt: 20 },
  gender: "male"
})

OR condition
db.manapis.find({
  $or: [
    { age: 20 },
    { age: 25 }
  ]
})



2️⃣ Projection Tricks

Return only specific fields.

db.manapis.find(
  { age: 25 },
  { name: 1, age: 1, _id: 0 }
)


Meaning:

show name
show age
hide _id

3️⃣ Sorting + Limit (Interview Favorite)

db.manapis.find()

.sort({ age: -1 })
.limit(5)


Meaning

Top 5 highest age

4️⃣ Aggregation Basics


Group by age
db.manapis.aggregate([
  {
    $group: {
      _id: "$age"
    }
  }
])

Count users by age


db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      total: { $sum: 1 }
    }
  }
])

5️⃣ Push Data into Array
db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      names: { $push: "$name" }
    }
  }
])


Output

Age 25 → [Rahul, Aman, Jugal]

6️⃣ Max / Min Query
db.manapis.aggregate([
{
 $group:{
   _id:null,
   maxAge:{ $max:"$age" },
   minAge:{ $min:"$age" }
 }
}
])

db.manapis.aggregate([{$group:{_id:null , maxage:{$max:'$age'} , minage:{$min:'$age'}}}])

{
  _id: null,
  maxage: 60,
  minage: 18
}

7️⃣ String Transformation Trick
db.manapis.aggregate([
{
 $project:{
   nameUpper:{ $toUpper:"$name" }
 }
}
])

8️⃣ Concatenate Fields
db.manapis.aggregate([
{
 $project:{
   fullName:{
     $concat:["$name","-",{ $toString:"$age"}]
   }
 }
}
])

9️⃣ Match + Group (Real Interview Question)

Find total male users by age

db.manapis.aggregate([
 { $match:{ gender:"male"} },
 { $group:{
     _id:"$age",
     total:{ $sum:1 }
 }}
])

🔟 Advanced Trick Question

Find second highest age

db.manapis.find()
.sort({age:-1})
.skip(1)
.limit(1)

🔥 Advanced Aggregation (Impress Interviewer)

Average age by gender

db.manapis.aggregate([
{
 $group:{
   _id:"$gender",
   avgAge:{ $avg:"$age" }
 }
}
])

db.manapis.aggregate([{$group:{_id:'$gender' , ages:{$avg:'$age'}}}])

⭐ Very Advanced (Rare but Powerful)

Add computed field

db.manapis.aggregate([
{
 $addFields:{
   ageGroup:{
     $cond:[
       { $gte:["$age",18]},
       "Adult",
       "Minor"
     ]
   }
 }
}
])

🎯 MongoDB Interview Trick Questions

Interviewers often ask:

1️⃣ Difference between

find()
vs
aggregate()


2️⃣ Difference between

$push
$addToSet


3️⃣ How to find

duplicate values


4️⃣ How to find

top 5 highest salary


5️⃣ How to perform

SQL JOIN in MongoDB


(using $lookup)

✅ If you want, I can also show 20 MongoDB advanced interview queries with real backend use cases (Node.js + API + system design) — these are very powerful for