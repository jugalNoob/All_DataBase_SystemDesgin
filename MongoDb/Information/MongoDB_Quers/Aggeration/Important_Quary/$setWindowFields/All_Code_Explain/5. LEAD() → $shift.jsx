5. LEAD() → $shift

Get next salary.

db.employees.aggregate([
{
  $setWindowFields:{
    sortBy:{salary:1},
    output:{
      nextSalary:{
        $shift:{
          output:"$salary",
          by:1
        }
      }
    }
  }
}
])
Output
40000 -> 45000
45000 -> 50000
50000 -> 60000
60000 -> 70000
70000 -> null

Meaning:

Look one row forward.