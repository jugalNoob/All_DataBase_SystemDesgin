db.manapis.aggregate([{$project:{arraysort:{ name:1  
      , age:{$ifNull:['$age' , 0]}}}}])