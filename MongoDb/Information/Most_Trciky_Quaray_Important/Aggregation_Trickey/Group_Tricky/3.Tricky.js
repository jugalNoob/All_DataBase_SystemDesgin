// Short :::::::::::: with id Impant 
db.manapis.aggregate([{ $match:{ age:{ $exists:true}} } , {$group:{ _id:'$age'}} , {$sort:{_id:1 }}] )




// check name and age by country ::::::::::::::::::::::


db.manapis.aggregate({ $group:{ _id:{age:'$age' , name:'$name' } , push:{$addToSet:'$country'}  } })




How much revenue was generated each month?


Solution


db.manapis.aggregate([

  {
    $group: {
      _id: {
        month: {
          $month: "$createdAt"
        }
      },


      revenue: {
        $sum: "$amount"
      }
    }
  }
])
Output
{
 _id: { month: 1 },
 revenue: 5000
}

Real-world:

Dashboard
Reports
Analytics
