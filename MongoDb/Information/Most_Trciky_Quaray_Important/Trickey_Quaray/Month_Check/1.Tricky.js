2. $month

Find events in March.

db.events.find({
  $expr: {
    $eq: [
      { $month: "$eventDate" },
      3
    ]
  }
})

Result

Conference
Meeting



{
  _id: '6ee1f4cf-a452-469e-b20c-e7a9ca2923b3',
  name: 'Grants',
  price: 284,
  country: 'Madagascar',
  bloodGroup: 'O+',
  email: 'Marlon.MacGyver75@yahoo.com',
  birthDate: '1994-02-26',
  age: 52,
  hobbies: [
    'firewall',
    'jammu',
    'jugal',
    'karan',
    'jugal'
  ],
  bio: 'Correptius calculus callide aperiam adulescens adicio.',
  isEligible: true,
  gender: 'gay',
  namecls: 'Frant'
}



db.manapis.find({
  $expr: {
    $eq: [
      { $month: { $dateFromString: { dateString: "$birthDate" } } },
      3
    ]
  }
})



db.outboxes.aggregate()


db.outboxes.find({
  $expr: {
    $and: [
      { $eq: [{ $year: "$createdAt" }, 2026] },
      { $eq: [{ $month: "$createdAt" }, 8] }
    ]
  }
})



2 .  c:::::::::::::::::::::

db.outboxes.find({
  $expr: {
    $and: [
      { $eq: [{ $year: "$createdAt" }, 2026] },
      { $eq: [{ $month: "$createdAt" }, 8] }
    ]
  }
})


{
  _id: ObjectId('6a86b2d60db5730af13d0419'),
  eventType: 'USER_SIGNUP',
  payload: {
    userId: ObjectId('6a86b2d60db5730af13d0417'),
    email: 'jugal@gmail.com'
  },
  status: 'SENT',
  retryCount: 0,
  nextRetryAt: ISODate('2026-08-20T07:55:02.438Z'),
  processAt: ISODate('2026-08-20T07:55:02.438Z'),
  createdAt: ISODate('2026-08-20T07:55:02.440Z'),
  updatedAt: ISODate('2026-08-20T07:55:02.953Z'),
  __v: 0
}


3 . 

db.outboxes.aggregate({ $expr: { $eq:[{$month:'$createdAt'} , 8] } })


db.outboxes.aggregate([
  {
    $group: {
      _id: {
        month: { $month: "$createdAt" }
      }
    }
  }
])