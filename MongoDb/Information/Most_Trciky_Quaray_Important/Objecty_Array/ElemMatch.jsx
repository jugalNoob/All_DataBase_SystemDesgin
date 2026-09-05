db.objectarray.find({timers:{
     $elemMatch:{ hours:5 
        , status:'Completed' } }})


        db.objectarray.find({
          timers:{$elemMatch:

         {task:'Coding' , 
            hours:5  } }})