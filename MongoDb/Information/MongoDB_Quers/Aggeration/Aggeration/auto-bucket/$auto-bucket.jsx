db.users.aggregate([
  {
    $bucketAuto: {
      groupBy: "$age",
      buckets: 3
    }
  }
])


| Feature      | `$bucket`                           | `$bucketAuto`                         |
| ------------ | ----------------------------------- | ------------------------------------- |
| Boundaries   | You specify exact boundaries        | MongoDB calculates automatically      |
| Bucket Sizes | Can vary based on data distribution | Roughly equal number of documents     |
| Use Case     | When you want fixed ranges          | When you want **automatic quantiles** |
