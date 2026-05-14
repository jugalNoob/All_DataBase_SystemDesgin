db.manapis.aggregate([{$group:{_id:'$age' ,
   names:{$push:'$name'}, total:{$sum:1} ,
    pricess:{$avg:'$price'} ,
     macing:{$max:'$price'}}}])



     db.manapis.aggregate([
  {
    $group: {
      _id: null,
      minAge: { $min: { $toInt: "$age" } },
      maxAge: { $max: { $toInt: "$age" } },
      avgAge: { $avg: { $toInt: "$age" } }
    }
  }
])




db.manapis.aggregate([{$group:{_id:'$age' , 
  names:{$push:'$name'} , total:{$sum:1} ,
   pricess:{$avg:'$price'} }}])

Adavnce --------->>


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





Perfect! You’re exploring MongoDB aggregation with $group, and your
 examples show a clear progression. Let me break down each one step by step.

1️⃣ Group by age only
db.manapis.aggregate([
  { $group: { _id: '$age' } }
])


Purpose: Groups all documents by the age field.

_id becomes the group key, so each distinct age value will appear once.

Result example:

{ "_id": 20 }
{ "_id": 25 }
{ "_id": 30 }


No other fields are included because you only specified _id.

2️⃣ Group by age and collect names
db.manapis.aggregate([
  { $group: { _id: '$age', names: { $push: '$name' } } }
])


Purpose: Groups by age and collects all name values in that group into an array.

$push adds each name into an array for that age.

Result example:

{ "_id": 20, "names": ["Alice", "Bob"] }
{ "_id": 25, "names": ["Charlie"] }

3️⃣ Group by age, collect names, and count total per group
db.manapis.aggregate([
  { $group: { _id: '$age', names: { $push: '$name' }, total: { $sum: 1 } } }
])


Purpose: Same as before, but also counts how many documents are in each age group.

$sum: 1 increments 1 for each document in that group.

Result example:

{ "_id": 20, "names": ["Alice", "Bob"], "total": 2 }
{ "_id": 25, "names": ["Charlie"], "total": 1 }


💡 Key Takeaways:

$group aggregates documents based on _id.

$push is used to collect values into an array.

$sum is used to count or sum numeric values per group.


4::
db.manapis.aggregate([{$group:{_id:'$age' , 
    names:{$push:'$name' }, total:{$sum:1} , 
    prices:{$avg:'$price'}}}])


    5::

    db.manapis.aggregate([{$group:{_id:'$age' , names:{$push:'$name' }, total:{$sum:1} , prices:{$min:'$price'} }}])


    6::
    db.manapis.aggregate([{$group:{_id:'$age' , names:{$push:'$name' }, total:{$sum:1} , prices:{$max:'$price'} }}])