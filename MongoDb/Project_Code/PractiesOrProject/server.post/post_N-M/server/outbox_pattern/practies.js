function test(){


   const event = await Outbox.findOneAndUpdate({event:pending} ,{$set:{event:'processs'}})

   console.log(event)

   let obj={event}

   switch event_type;

   case "USER_SIGNUP":

   break


   case 'user_new'

   


   if(event._id){

    await Outbox.findOneAndUpdate({_id:event.id} ,{$set:{event:'complete'}})


   }




}