
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email:{type:String , required:true},
  password:{type:String , required:true},
status: {
  type: String,
  enum: ['process', 'sendemail', 'failemail'],
  default: 'process'
}
,
  yearOld: { 
      type: Number 
    },

}); 




// ---- >>> methods 


Date.prototype.lastYear=function(){
   return this.getFullYear() - 1;
}


userSchema.methods.mysimple = async function () {
  const date = new Date();
  this.YearOld = (date.getFullYear() - 1).toString();
  await this.save();
  return this.YearOld;
};




//post --- >> 

userSchema.post("save", function (doc) {
  if (this.$locals.alreadyLogged) return;
  this.$locals.alreadyLogged = true;

  console.log("User saved:", doc.email);
});


// ---- >> pre 





import argon2 from "argon2";

export function hashPassword(schema) {
  schema.pre("save", async function () {
    if (this.isModified("password")) {
      this.password = await argon2.hash(this.password);
    }
  });
}


// userSchema.pre('save' , function(){

// })



userSchema.plugin(jwtPlugin);
userSchema.plugin(referhjwtPlugin)
userSchema.plugin(hashPassword);
userSchema.plugin(PostNofication );
userSchema.plugin(AdminTokens)


export const User = mongoose.model('Usersdata', userSchema);





export  const user= mongoose.model("User", userSchema);
// module.exports = mongoose.model("User", userSchema);