7. Running SUM() OVER()
SQL
SUM(salary)
OVER(
ORDER BY salary
)
MongoDB
db.employees.aggregate([
{
  $setWindowFields:{
    sortBy:{salary:1},
    output:{
      runningTotal:{
        $sum:"$salary",
        window:{
          documents:["unbounded","current"]
        }
      }
    }
  }
}
])
Output
40000 -> 40000
45000 -> 85000
50000 -> 135000
60000 -> 195000
70000 -> 265000