
::::::::::::::::::::::::: ----------------------->>>

db.manapis.aggregate([
  {
    $project: {
      status: {
        $cond: {
          if: { $gte: ["$age", 18] },
          then: {
            $concat: [
              { $toUpper: { $ifNull: ["$name", ""] } },
              "-",
              { $toUpper: { $ifNull: ["$country", ""] } }
            ]
          },
          else: "MINOR"
        }
      }
    }
  }
])


::::::::::::::::: -------------------------------->?>>


db.manapis.aggregate([
  {
    $group: {
      _id: "$age",
      names: {
        $push: {
          $cond: {
            if: { $gte: ["$age", 18] },
            then: "$name",
            else: "$$REMOVE"
          }
        }
      }
    }
  },
  { $limit: 10 }
])








status: {
  $cond: [
    { $gte: ["$age", 18] },
    {
      $concat: [
        { $toUpper: "$name" },
        "-",
        { $toUpper: "$country" }
      ]
    },
    "MINOR"
  ]
}
