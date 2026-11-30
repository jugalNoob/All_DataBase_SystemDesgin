db.manapis.aggregate([{$match:{age:{$exists:true}}},{$group:{_id:{name:'$name' , age:'$age'}}} , {$sort:{'_id.age':1 }}])


db.manapis.aggregate([
  {
    $match: {
      age: { $exists: true }
    }
  },
  {
    $group: {
      _id: "$age"
    }
  },
  {
    $sort: {
      _id: 1
    }
  },
  {
    $limit: 5
  }
])