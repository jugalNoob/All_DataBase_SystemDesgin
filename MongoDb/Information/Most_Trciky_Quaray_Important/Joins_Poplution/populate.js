let mongoose;


let student=new mongoose.schema({
    name:String,
    email:String,
    age:Number
})

//just practies  
let student=new mongoose.schema({
   user_id:{
    type:mongoose.schema.type.ObjectId ,
    refer:'users'
   },
   producer_name:String,
 timers:{
    type:Date,
    default:Date.now
 }
})

db.main.aggregation ({ 
    $lookup:{ from'users', localField:'user_id'
         , foreignField:'_id' , 
         as:'userproducerIndoer' } })


const data = await Main.find().populate("user_id");