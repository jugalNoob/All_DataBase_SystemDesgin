db.manapis.aggregate([
  {
    $project: {
      hobbyCount: {
        $cond: {
          if: { $isArray: "$hobbies" },
          then: { $size: "$hobbies" },
          else: 0
        }
      }
    }
  }
])



⚡ Cleaner Version (Pro 🔥)

If you trust data is mostly correct:

db.manapis.aggregate([
  {
    $project: {
      fullhobbies: {
        $size: { $ifNull: ["$hobbies", []] }
      }
    }
  }
])