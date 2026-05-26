db.manapis.aggregate([
  {
    $project: {
      arrayname: {
        $cond: {
          if: { $isArray: "$hobbies" },
          then: { $size: "$hobbies" },
          else: "$$REMOVE"
        }
      }
    }
  }
])



:::::::::::::: ------------------ :::::::::::: ----------><><><><><><><></></></></></></></>



db.manapis.aggregate([
  {
    $project: {
      arrayname: {
        $size: {
          $ifNull: ["$hobbies", []]
        }
      }
    }
  }
])
