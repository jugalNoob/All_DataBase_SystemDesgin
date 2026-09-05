db.SetwindowFields.aggregate([
{
  $setWindowFields:{
    sortBy:{salary:1},
    output:{
      avgSalary:{
        $avg:"$salary",
        window:{
          documents:["unbounded","current"]
        }
      }
    }
  }
}
])




Output:

40000 -> 40000
45000 -> 42500
50000 -> 45000
60000 -> 48750
70000 -> 53000

Running average.