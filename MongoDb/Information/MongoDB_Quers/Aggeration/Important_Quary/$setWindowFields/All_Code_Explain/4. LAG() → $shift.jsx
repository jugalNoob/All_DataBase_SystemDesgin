4. LAG() → $shift

Get previous employee salary.

SQL
LAG(salary)
MongoDB
db.employees.aggregate([
{
  $setWindowFields:{
    sortBy:{salary:1},
    output:{
      previousSalary:{
        $shift:{
          output:"$salary",
          by:-1
        }
      }
    }
  }
}
])



db.lives.aggregate([{  $setWindowFields:
   { sortBy:{ salary:1 } , output: 
   { jugalsharma: {  $shift:{ output:
    '$salary' , by:-1  } }  } } }])



db.lives.aggregate([{$setWindowFields: {
    partitionBy:'$department' , 
      sortBy:{salary:1}  ,
       output:{  jugalsharma: 
        { $shift:{  output:'$salary' , by:-1  } } } }}]) 





Output
40000 -> null
45000 -> 40000
50000 -> 45000
60000 -> 50000
70000 -> 60000
Meaning

Look one row backward.