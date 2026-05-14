db.manapis.aggregate([
  { $match: { age: { $type: 'number' } } },
  {
    $group: {
      _id: null,
      minage: { $min: '$age' },
      maxage: { $max: '$age' },
      avage: { $avg: '$age' },
      counts: { $sum: 1 }
    }
  }
])



2::: -- ::: 

db.manapis.aggregate([
  { $match: { age: { $type: 'number' } } },
  {
    $group: {
      _id: null,
      totalEmployees: { $sum: 1 },
      avgAge: { $avg: '$age' },
      minAge: { $min: '$age' },
      maxAge: { $max: '$age' }
    }
  },
  {
    $project: {
      _id: 0,
      totalEmployees: 1,
      avgAge: 1,
      minAge: 1,
      maxAge: 1
    }
  }
])



00 :: - ::  


db.manapis.aggregate([{$group:{_id:'$age' , 
    names:{$push:'$name' }, total:{$sum:1} , 
    prices:{$avg:'$price'}}}])


3:: - ::

db.manapis.aggregate([{$group:{_id:'$age' , 
  names:{$push:'$name'} , total:{$sum:1} ,
   pricess:{$avg:'$price'} }}])


4:: -:: 
   
db.manapis.aggregate([
  // 1️⃣ Filter documents first
  { 
    $match: { 
      gender: "male", 
      age: { $gt: 20 } 
    } 
  },

  // 2️⃣ Group by age (or any group key)
  { 
    $group: { 
      _id: "$age",                     // Group by age
      names: { $push: "$name" },       // Collect names in this age group
      maxSalary: { $max: "$salary" },  // Max salary in this age group
      minSalary: { $min: "$salary" }   // Min salary in this age group
    } 
  },

  // 3️⃣ Sort by maxSalary descending
  { 
    $sort: { maxSalary: -1 } 
  },

  // 4️⃣ Limit top 2 groups
  { 
    $limit: 2 
  }
])

