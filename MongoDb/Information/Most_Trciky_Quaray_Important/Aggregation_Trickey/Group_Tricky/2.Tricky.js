1 find group country age ? 


db.manapis.aggregate([
  {
    $group: {
      _id: "$country",
      countries: {
        $addToSet: "$age"
      } ,minage:{$min:'$age'},  maxage:{$max:'$age'},
       counts:{$sum:1 }
    }
  }
])



Q country make group age id push and sort ? 
db.manapis.aggregate([
  {
    $group: {
      _id: "$country",
      ages: { $addToSet: "$age" }
    }

  },
  {

    $project: {
      ages: { $sortArray: { input: 
        "$ages", sortBy: 1 } }
        
    }
  }
])


2️⃣ Find Top 5 Highest Salary

db.manapis.aggregate([{$project:{_id:0,name:1,age:1}}
  ,{$sort:{age:-1}},{$skip:1},{$limit:1}])


  
6️⃣ Find Average Salary


db.manapis.aggregate([
  {
    $group: {
      _id: null,
      count: { $avg: '$age' }
    }
  }
])


3 . Find Average salary every Country group ?

db.manapis.aggregate([
  {
    $group: {
      _id: '$Country',
      age:{$avg:'avge'}
    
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
db.manapis.aggregate([{$match:{age:{$gt:18}}} ,
    {$addFields:{status:true}}])


    🔟 Match + Group + Sort (Advanced)


    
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
    {match:{age:{$gte:20 , $lte:30 } }}
    {set:{status:'active' }}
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

