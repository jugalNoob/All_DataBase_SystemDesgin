db.manapis.aggregate([
  {
    $project: {
      arramap: {
        $cond: {
          if: { $gt: ["$age", 18] },
          then: {
            $map: {
              input: "$hobbies",
              as: "hh",
              in: { $toUpper: "$$hh" }
            }
          },
          else: "$$REMOVE"
        }
      }
    }
  }
])