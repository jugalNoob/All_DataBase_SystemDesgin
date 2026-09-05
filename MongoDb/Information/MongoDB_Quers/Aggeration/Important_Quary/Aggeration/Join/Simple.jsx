db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "from", /// this send to message
      foreignField: "to", /// this is reciver to message
      as: "users"
    }
  }
])


{
  _id: ObjectId('6a43c939faf854784fcddfd5'),
  from: ObjectId('6a43c72d76b491d5f499c9b7'),
  to: ObjectId('6a43c75167e380368fb78625'),
  message: 'hi karan i am jugal',
  createdAt: 2026-06-30T13:48:41.567Z,
  updatedAt: 2026-06-30T13:48:41.567Z,
  __v: 0,
  sender: [
    {
      _id: ObjectId('6a43c72d76b491d5f499c9b7'),
      name: 'jugal',
      email: 'jugal@gmail.com',
      createdAt: 2026-06-30T13:39:57.923Z,
      updatedAt: 2026-06-30T13:39:57.923Z,
      __v: 0
    }
  ]
}


  6a43c72d76b491d5f499c9b7 // jugal Id 

  6a43c75167e380368fb78625 // Karan ID 



::::::::::::::::::::: --------------------->>>

db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "from",
      foreignField: "_id",
      as: "sender"
    }
  } , {$limit: 1}
])


  _id: ObjectId('6a43c939faf854784fcddfd5'),
  from: ObjectId('6a43c72d76b491d5f499c9b7'),
  to: ObjectId('6a43c75167e380368fb78625'),

user
  
  6a43c72d76b491d5f499c9b7 // jugal Id 

  6a43c75167e380368fb78625 // Karan ID 


 {
  _id: ObjectId('6a43c939faf854784fcddfd5'),
  from: ObjectId('6a43c72d76b491d5f499c9b7'),
  to: ObjectId('6a43c75167e380368fb78625'),
  message: 'hi karan i am jugal',
  createdAt: 2026-06-30T13:48:41.567Z,
  updatedAt: 2026-06-30T13:48:41.567Z,
  __v: 0,
  sender: [
    {
      _id: ObjectId('6a43c72d76b491d5f499c9b7'),
      name: 'jugal',
      email: 'jugal@gmail.com',
      createdAt: 2026-06-30T13:39:57.923Z,
      updatedAt: 2026-06-30T13:39:57.923Z,
      __v: 0
    }
  ]
}


::::::::::::

db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "from",
      foreignField: "_id",
      as: "sender"
    }
  },
  {
    $unwind: "$sender"
  },
  {
    $lookup: {
      from: "usermessages",
      localField: "to",
      foreignField: "_id",
      as: "receiver"
    }
  },
  {
    $unwind: "$receiver"
  },{$limit:1}
])







db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "from",
      foreignField: "_id",
      as: "sender"
    }
  },
 
  {
    $lookup: {
      from: "usermessages",
      localField: "to",
      foreignField: "_id",
      as: "receiver"
    }
  },
{$limit:1}
])