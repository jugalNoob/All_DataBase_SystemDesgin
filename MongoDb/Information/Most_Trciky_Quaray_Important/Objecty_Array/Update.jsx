db.objectarray.updateOne(
  {
    name: "Jugal",
    "timers.task": "Coding"
  },
  {
    $inc: {
      "timers.$.hours": 1
    }
  }
)


Document
│
├── name = "Shyam" ✅
│
└── timers
     │
     ├── task = 1 ❌
     ├── task = 5 ✅  ← $ points here
     └── task = 7 ❌

$inc → hours + 1


:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::


// All  ------------------<><><><><><>


db.objectarray.updateOne(
  {},
  {
    $inc: {
      "timers.$[].hours": 1
    }
  }
)




    ///Fileter Important ::::::::::::::::::::::::::

    db.objectarray.updateOne(
  {},
  {
    $inc: {
      "timers.$[t].hours": 1  //Inr Importtant
    }
  },
  {
    arrayFilters: [{ "t.task": 3 }] // check  
  }
)


// This Update filterArray

db.manapis.updateOne(
  { name: "Jugal", "timers.hours": 7 },
  { $inc: { "timers.$[t].hours": 1 } },
  { arrayFilters: [{ "t.hours": 7 }] }
)

db.objectarray.updateOne({'timers.hours':11} , {$inc:{ 'timers.$[t].hours':1 }} , {arrayFilters:[{ 't.hours':11 }]})