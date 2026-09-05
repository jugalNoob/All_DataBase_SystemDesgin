1.
duplicate   Then Count


db.manapis.aggregate([  { $match:{ age:{  $gte:18} }},
    { $group:{ _id:'$age' } } ,
     {$count:'jugalksharma'}])


     2. Duplate Remove 

db.manapis.aggregate([  { $match:{ age:{  $gte:18} }},
    { $group:{ _id:'$age' } } ,])


3. distinct
db.manapis.distinct("age").length
db.manapis.distinct("age" , {exists:true})
db.manapis.distinct("age" , {age:{$gte:18}})


4. count how many duplate age 


db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 }
    }
  },
  {
    $match: {
      count: { $gt: 1 }
    }
  }
])

6.Find duplicate records and show documents

db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      count: { $sum: 1 },
      docs: { $push: "$$ROOT" }
    }
  },
  {
    $match: {
      count: { $gt: 1 }
    }
  }
])