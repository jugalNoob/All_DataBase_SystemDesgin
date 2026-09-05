3. $dayOfMonth

Find events on the 15th.

db.events.find({
  $expr: {
    $eq: [
      { $dayOfMonth: "$eventDate" },
      15
    ]
  }
})

Result

Conference
Meeting