db.objectarray.updateOne(
  { name: "Priya" },
  {
    $inc: {
      "timers.$[t].hours": 1
    }
  },
  {
    arrayFilters: [
      { "t.task": "Coding" }
    ]
  }
)


/./All Update Incrment ::::::::::::::::::::


db.objectarray.updateOne({name:'Priya'} , {$inc:{'timers.$[].hours':1}})