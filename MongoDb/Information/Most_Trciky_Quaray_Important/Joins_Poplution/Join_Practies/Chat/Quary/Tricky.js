db.messages.aggregate([{ $lookup:{ from:'usermessages' ,
       localField:'from' , foreignField:'_id' , 
       as:'sender' }}


    ,{$lookup:{ from:'usermessages' ,
       localField:'to' , foreignField:'_id' , 
       as:'reserver' }},
                       {$project:{name:1 , email:1 , message:1 }}     
       
       ,{$limit:1}])





       db.messages.aggregate([{ $lookup:{ from:'usermessages' ,
       localField:'from' , foreignField:'_id' , 
       as:'sender' }}


    ,{$lookup:{ from:'usermessages' ,
       localField:'to' , foreignField:'_id' , 
       as:'reserver' }},
                       {$unwind:{ path:'$message' , includeArrayIndex:'jugal' }}     
       
       ,{$limit:1}])