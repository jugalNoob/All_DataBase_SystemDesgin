db.timer.find({ isOnline:true,

  $expr: {

    $eq: [

      { $year: "$eventDate" },

      2024

    ]

  }

})



How it works
2024-03-15
   │
   ▼
$year
   │
   ▼
2024

MongoDB compares:

2024 == 2024

Result:

Conference

Workshop

