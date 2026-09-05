db.objectarray.updateOne({name:'Jugal',
   'timers.hours':5} 
   , {$inc:{ 'timers.$.hours':1 }}

db.objectarray.updateOne(
  { name: "Jugal", "timers.hours": 5 },
  { $inc: { "timers.$.hours": 1 } }
)

//Include vs Projection
1 | db.manapis.find().projection({name:1})

db.manapis.find({age:{$gte:18}}).projection({_id:0,name:1})

db.manapis.find({} ,{name:1})


:: ---------::::
db.manapis.countDocuments({age:{$lt:30}})



check by dataofBriteDate

db.manapis.find({})
.sort({ birthDate: -1 })
.limit(5)


Compare two fields

Equal (==)
db.manapis.find({
  $expr: {
    $eq: ["$age", "$price"]
  }
})

Returns documents where:

age == price


db.manapis.find({
  $expr: {
    $gt: ["$price", "$age"]
  }
})


2 Tricky ::::::::::::::::::::::::::::::::::

Check Time Users ::#
2. $month

Find events in March.

db.events.find({
  $expr: {
    $eq: [
      { $month: "$eventDate" },
      3
    ]
  }
})


db.events.find({
  $expr: {
    $eq: [
      { $dayOfMonth: "$eventDate" },
      15
    ]
  }
})


3 :::: Tricky cherck Name Length :::::::::::::

db.manapis.find({
  $expr: {
    $eq: [
      { $strLenCP: "$name" },
      4
    ]
  }
})


db.manapis.find({$expr:
  { $eq:[{$strLenCP:'$name'} ,4] }})
.projection({_id:0,name:1})


db.manapis.find().showRecordId()


Q count quine value :::::::::
db.manapis.countDocuments({
  name: "Jugal"
})
db.manapis.countDocuments({
  name: { $exists: true }
})

countDocuments()              → count documents
countDocuments({name: ...})   → count matching documents
distinct("name").length       → count unique names


::::::::::::::::::

db.manapis.find({age:{ $eq:18}} , {_id:0,name:1}).sort({name:1})


1.  check Null 
db.manapis.find({
  age: { $exists: false }
})

is not null
db.manapis.find({
  age: { $exists: true }
})
db.manapis.find({age:{ $eq:18 , $exists:true } })