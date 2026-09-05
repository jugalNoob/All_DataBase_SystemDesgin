9. COUNT() OVER()


db.SetwindowFields.aggregate([
{
  $setWindowFields:{
    sortBy:{salary:1},
    output:{
      totalEmployees:{
        $count:{},
        window:{
          documents:["unbounded","current"]
        }
      }
    }
  }
}
])

Output:

40000 -> 1
45000 -> 2
50000 -> 3
60000 -> 4
70000 -> 5

Running count.