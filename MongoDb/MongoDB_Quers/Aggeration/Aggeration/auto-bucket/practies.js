db.manapis.aggregate([{$bucketAuto:{groupBy:'$age' , buckets:3}}])


db.manapis.aggregate([
  {
    $bucketAuto: {
      groupBy: "$age",
      buckets: 3,
      output: {
        avgAge: { $avg: "$age" },
        minAge: { $min: "$age" },
        maxAge: { $max: "$age" }
      }
    }
  }
])



