db.manapis.aggregate([{$project:{arraysort:{ name:1  
      , age:{$ifNull:['$age' , 0]}}}}])

      db.manapis.aggregate([{$project:{_id:0,name:1 , age:{$ifNull:['$age' , 0]}}}])

