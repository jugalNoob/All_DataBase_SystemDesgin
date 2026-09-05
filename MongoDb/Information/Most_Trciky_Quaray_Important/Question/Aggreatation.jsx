db.manapis.aggregate([
  {

    $group: {
      _id: "$country",
      ages: { $addToSet: "$age" }
    }

  },

  {

    $project: {

      ages: { $sortArray: { input: 
        "$ages", sortBy: 1 } }
        
    }
  }
])