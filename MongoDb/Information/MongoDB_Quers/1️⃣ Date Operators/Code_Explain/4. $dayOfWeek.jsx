4. $dayOfWeek

MongoDB returns:

Value	Day
1	Sunday
2	Monday
3	Tuesday
4	Wednesday
5	Thursday
6	Friday
7	Saturday

Example:

db.events.find({
  $expr: {
    $eq: [
      { $dayOfWeek: "$eventDate" },
      6
    ]
  }
})

This finds events that occurred on Friday.