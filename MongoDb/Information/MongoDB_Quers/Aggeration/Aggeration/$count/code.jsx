db.manapis.aggregate([
  {
    $count: "totalUsers"
  }
])


db.manapis.countDocuments()

