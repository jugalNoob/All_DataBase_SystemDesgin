::::::::::: Thired One Is Important :::::::::::::::::::

db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "Check_Upload"
    }
  } 
  , {$limit: 1}

])




db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "sender"
    }
  },
  {
    $unwind: "$sender"
  },
  {
    $project: {
      message: 1,
      "sender.name": 1
    }
  }
]);



::::::::::: Thired One Is Important :::::::::::::::::::

db.messages.aggregate([
  {
    $lookup: {
      from: "uploadvideos",
      localField: "from",
      foreignField: "userId",
      as: "uploadedVideos"
    }
  },
  {
    $lookup: {
      from: "watchhistories",
      localField: "to",
      foreignField: "userId",
      as: "watchHistory"
    }
  },
  {
    $limit: 1
  }
])


messages.from  ─────────────► uploadvideos.userId
        (Who uploaded videos?)

messages.to ────────────────► watchhistories.userId
        (Who watched videos?)


/// MainYour your and Watch Video :::::::::::::::::::::::::::
db.messages.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "from",
      foreignField: "_id",
      as: "login"
    }
  },
  {
    $lookup: {
      from: "watchhistories",
      localField: "to",
      foreignField: "userId",
      as: "watchHistory"
    }
  },
  {
    $limit: 1
  }
]);




{
    "from": ObjectId("A"),
    "to": ObjectId("B"),

    "login": [
        {
            "_id": ObjectId("A"),
            "name": "Jugal"
        }
    ],

    "watchHistory": [
        {
            "videoId": ObjectId("V1"),
            "watchTime": 250
        }
    ]
}