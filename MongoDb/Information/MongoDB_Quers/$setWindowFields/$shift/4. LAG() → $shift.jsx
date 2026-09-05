db.SetwindowFields.aggregate([{ 
  $setWindowFields: {  
    sortBy:{salary:1} 
    , output:{ jugalsharma:
       {  $shift:{ 
        output:'$salary'
         ,by:-1 } } } 
          } }])


          Step 2: $shift
$shift: {
    output: "$salary",
    by: -1
}
output: "$salary" → return the salary value.
by: -1 → take the value from the previous document in the sorted order.


| Name  | Salary | Previous Salary (`by: -1`) |
| ----- | -----: | -------------------------: |
| Ankit |  25000 |                     `null` |
| Jugal |  35000 |                      25000 |
| Shyam |  40000 |                      35000 |
| Ravi  |  45000 |                      40000 |
| Anku  |  50000 |                      45000 |
| Ram   |  60000 |                      50000 |
| Mohan |  70000 |                      60000 |



Easy way to remember
by: -1 → look one row up (previous document)
by: 1 → look one row down (next document)

Since your query uses:

sortBy: { salary: 1 }

the "previous" and "next" are based on the salaries after they have been sorted in ascending order.

Interview definition

$shift returns a field value from another document in the sorted window.

by: -1 returns the previous document's value.
by: 1 returns the next document's value.
The order is determined by sortBy (and separately within each partitionBy if one is used).




::::::::: Next Explain In Shift ::::::::::::::::::::


db.SetwindowFields.aggregate([{ 
  $setWindowFields: {  
    sortBy:{name:1} 
    , output:{ jugalsharma:
       {  $shift:{ 
        output:'$salary'
         ,by:-1 } } } 
          } }])



MongoDB no longer looks at salary
order. It first sorts the 
documents alphabetically by
name, and then $shift
uses that order.

Step 1: Sort by name


| Name  | Salary |
| ----- | -----: |
| Ankit |  25000 |
| Anku  |  50000 |
| Jugal |  50000 |
| Jugal |  35000 |
| Mohan |  70000 |
| Ram   |  60000 |
| Ravi  |  45000 |
| Shyam |  40000 |



:::::::: Explain 3 Ver Important :::::::::::


sortBy: {
  name: 1,
  salary: 1
}



db.SetwindowFields.aggregate([{ 

  $setWindowFields: {  

    
sortBy: {
    department: 1,
    salary: -1,
    age: 1
}

    , output:{ jugalsharma:
       {  $shift:{ 
        output:'$salary'
         ,by:-1 } } } 
          } }])




    
sortBy: {
    department: 1,
    salary: -1,
    age: 1
}



          :::: explain 4 With partitionBy :::::::::::::::::






db.lives.aggregate([{$setWindowFields: {
    partitionBy:'$department' , 
      sortBy:{salary:1}  ,
       output:{  jugalsharma: 
        { $shift:{  output:'$salary' , by:-1  } } } }}]) 






