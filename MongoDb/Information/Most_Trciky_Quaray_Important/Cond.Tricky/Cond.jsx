db.manapis.aggregate([
  {
    $project: {
      _id: 0,
      name: 1,
      condas: {
        $cond: {
          if: {
            $eq: [
              { $strLenCP: "$name" },
              5
            ]
          },
          then: { $toUpper: "$name" },
          else: 0
        }
      }
    }
  }
])