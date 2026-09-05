
//All Message all With Data
db.users.aggretation([{ $gorup:{ id:Date.now , message:{$push:'$message'} } }])

//Start Last Messagge Check 
db.users.aggretation([{$sort:{message:-1}} , { $gorup:{ id:Date.now , message:{$push:'$message'} } }])


//Id Message Check
db.users.aggretation([{ $gorup:{ id:'$from' , message:{$push:'$message'} } }])


//to Id message Check 
db.users.aggretation([{ $gorup:{ id:'$from' , message:{$push:'$message'} } }])


// -- >>Add Data or Time 

// Month day Message 

db.users.aggretation([{}])



//persion send message in day of Month  ::: search message and from 
db.events.find({message,from , 
  $expr: {
    $eq: [
      { $dayOfMonth: "$eventDate" },
      15
    ]
  }
})



//persion send message in day of Month  ::: search message and to 


db.events.find({message,to  , 
  $expr: {
    $eq: [
      { $dayOfMonth: "$eventDate" },
      15
    ]
  }
})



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