21. What is a Document in Mongoose?

A document is an instance of a model.

Example:

const user =
new User({

name:"Jugal"

})

user is a Mongoose document.

22. mongoose.connect()

Used to connect Node.js application 
with MongoDB.

Example:

mongoose.connect(
"mongodb://localhost:27017/test"
)
.then(()=>{
console.log("Connected")
})


23. Schema.Types.ObjectId

Used for MongoDB ObjectId type.

Example:

const schema =
new mongoose.Schema({

userId:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

})

Used for relationships.

Example:

User
 |
Post


24. How to create a Model?

Example:

const mongoose=require("mongoose")


const userSchema=
new mongoose.Schema({

name:String

})


const User=
mongoose.model(
"User",
userSchema
)



25. How to insert data?

create()
await User.create({
name:"Jugal"
})


save()

const user =
new User({
name:"Jugal"
})

await user.save()