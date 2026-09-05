db.SetwindowField.aggregate([
  {
    $setWindowFields: {
      partitionBy: "$department",
      sortBy: { salary: 1 },
      output: {
        jugalsharma: {
          $documentNumber: {}
        }
      }
    }
  }
])