db.manapis.aggregate([
  {
    $match: {
      age: { $lt: 50 }
    }
  },
  {
    $project: {
      name: 1,
      age: 1,
      _id: 0
    }
  }
]).explain("executionStats")


::: 2 :: ---  ::: --- ::: 


db.manapis.aggregate([{$group:{_id:null , minage:{$sum:'1'}}}])


db.manapis.aggregate([{$match:{age:{$lt:20}}} ,{$group:{_id:null , countage:{$sum:1}}}])



Query 2

Query 2
Collection
   ↓
$match (reduce docs)
   ↓
$group
   ↓
Count filtered docs

Second pipeline is more optimized because:

fewer documents reach $group
less memory
faster aggregation


