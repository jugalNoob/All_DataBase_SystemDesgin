6. $week

Find events in week 12.

db.events.find({
  $expr: {
    $eq: [
      { $week: "$eventDate" },
      12
    ]
  }
})