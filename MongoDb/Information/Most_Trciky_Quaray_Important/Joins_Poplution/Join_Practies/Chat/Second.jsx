messages
-----------------
from = Jugal_ID

          |
          | compare
          V

users
-----------------
_id = Jugal_ID   ✅ Match

sender = Jugal


db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "from",
      foreignField: "_id",
      as: "sender"
    }
  } ,  {
    $lookup: {
    from: "usermessages",
    localField: "to",
    foreignField: "_id",
    as: "receiver"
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


///:::::::::::::::::: Second :::::::::::::::

 from: "usermessages",
    localField: "to",
    foreignField: "_id",
    as: "receiver"

   
    db.messages.aggregate([
  {
    $lookup: {
    from: "usermessages",
    localField: "to",
    foreignField: "_id",
    as: "receiver"
    }
  } , {$limit: 1}
])



::::::::::: Thired One Is Important :::::::::::::::::::




db.messages.aggregate([
  {
    $lookup: {
      from: "usermessages",
      localField: "from",
      foreignField: "_id",
      as: "sender"
    }
  } ,  {
    $lookup: {
    from: "usermessages",
    localField: "to",
    foreignField: "_id",
    as: "receiver"
    }
  } , {$limit: 1}

])


/// who sender and who is reciver

                 messages Collection

          from                    to
           │                      │
           ▼                      ▼
      Jugal_ID               Karan_ID
           │                      │
           │                      │
           ▼                      ▼
     users._id               users._id
           │                      │
           ▼                      ▼
        Jugal                  Karan
           │                      │
           ▼                      ▼
       sender                 receiver