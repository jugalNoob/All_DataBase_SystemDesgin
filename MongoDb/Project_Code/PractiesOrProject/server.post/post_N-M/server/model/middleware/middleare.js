import mongoose from "mongoose";

const updateUserSchema = new mongoose.Schema({
  name: {
    type: String
  },

  email: {
    type: String
  },

  random: {
    type: Number,
    default: 0
  }
});

// BEFORE save
updateUserSchema.pre("save", function (next) {
  this.random = Math.random() * 10;
});



Student.create()
      |
      v
pre("save") middleware runs
      |
      v
this.random = Math.random() * 10
      |
      v
Mongoose saves the document


// AFTER save
updateUserSchema.post("save", function (doc) {
  console.log("User saved:");
  console.log(doc);

});


// Methods::: 
updateUserSchema.methods.updates=function(){
  this.random = Math.random() * 10;
  this.save()
  next();

}



const User = mongoose.model("User", updateUserSchema);

export default User;