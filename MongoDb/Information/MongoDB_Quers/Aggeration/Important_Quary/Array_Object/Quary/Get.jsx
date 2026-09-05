//This is ALl get 
db.objectarray.find({
  "timers.hours": { $gt: 4 }
})



//This is only get  ----------
// --------<><><><>


db.objectarray.find(
  { "timers.hours": { $gt: 4 } },
  { "timers.$": 1 }
)

db.objectarray.find({'timers.hours':{$gt:3}} 
    , {'timers.$':1})



