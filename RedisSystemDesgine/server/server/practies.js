function app(req,res){

  let limit=req.quaray.limit
  
  let page=req.quaray.page

  
  let skip=(page-1)*limit 

  let find=await student.find()
  .sort({age:1})
  .skip(skip)
  .limit(limit+1)

  let haptime=false; 

  if(find.length>length){

    find.pop()

    haptime=true
  }


  
}


// import mongoose from 'mongose'

// let student=await mongoose.sehema({


//   name:{
//     type:String,
//     unqie:true,
//     required:true ,
//     maxlength:10
//   }

//   ,email:{
//     type:String,

//   },


// password:{
// type:Number
//   },

//   array:[{type:string}],

//   arraubject:[{
//     name:{} 
//     ,number:{}}]


// })



// studentcreateIndex({name:1})
// studentcreateIndex({name:1 , age:1},{unqie:true})
// studentcreateIndex({name:1})
// studentcreateIndex({'aeeaubject.name':1})

// let refers=await mongoose.sechema({

//   from:{
//     type:mongoose.sechema.type.ObjectId,
//     refer:'user'
//   },

  
//  to:{
//     type:mongoose.sechema.type.ObjectId,
//     refer:'user'
//   },


//   message:{
//     type:'jugal'
//   }

// })