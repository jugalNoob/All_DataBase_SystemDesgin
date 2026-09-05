5. $dayOfYear

Find the 75th day of the year.

db.events.find({
  $expr: {
    $eq: [
      { $dayOfYear: "$eventDate" },
      75
    ]
  }
})

MongoDB counts the day starting from January 1.

Jan 1 = 1

Jan 2 = 2

...

Mar 15 = 75 (in a leap year like 2024)