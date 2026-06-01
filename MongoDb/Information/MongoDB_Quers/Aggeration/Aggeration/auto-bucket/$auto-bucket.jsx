db.users.aggregate([
  {
    $bucketAuto: {
      groupBy: "$age",
      buckets: 3
    }
  }
])



db.users.aggregate([
{
 $bucketAuto:{
   groupBy:"$age",
   buckets:3,
   output:{
      totalUsers:{
         $sum:1
      },
      avgAge:{
         $avg:"$age"
      }
   }
 }
}
])





You only tell MongoDB:

Make 3 groups

MongoDB automatically calculates the boundaries.


| Feature      | `$bucket`                           | `$bucketAuto`                         |
| ------------ | ----------------------------------- | ------------------------------------- |
| Boundaries   | You specify exact boundaries        | MongoDB calculates automatically      |
| Bucket Sizes | Can vary based on data distribution | Roughly equal number of documents     |
| Use Case     | When you want fixed ranges          | When you want **automatic quantiles** |
