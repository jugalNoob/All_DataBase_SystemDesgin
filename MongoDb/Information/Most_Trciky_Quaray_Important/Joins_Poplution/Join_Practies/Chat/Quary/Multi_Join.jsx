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

db.messages.aggregate([{ $lookup:{ from:'usermessages' ,
       localField:'from' , foreignField:'_id' , 
       as:'sender' }}


    ,{$lookup:{ from:'usermessages' ,
       localField:'to' , foreignField:'_id' , 
       as:'reserver' }}
       
       
       ,{$limit:1}])

/// who sender and who is reciver ::::::::::::::::::::::::::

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