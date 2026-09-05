import mongoose from "mongoose";
  import jwt from 'jsonwebtoken';
  const secretKey = 'jhdscukhfvehihuifvdhifvdhiuyifvdiuhvfdygugvfdyufvdg';

import  {userTokenSchema} from '../student_schema/userToken.js'
import {updateUserSchema} from '../student_schema/updateUser.js'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
   
    },


    Admin:{
  isAdmin: { type: Boolean, default: true},
  tokens: [{ token: String, date: { type: Date, default: Date.now } }],
  },

    formSubmitTime: {
      type: Date,
      default: Date.now
    },

   usersupdate: {
    type: updateUserSchema,
    default: () => ({})
},

mainusertoken: {
  type: userTokenSchema,
  default: () => ({})
}
,

    lastUpdateDate: {
      type: Date,
      default: null
    },

     yearOld: { 
      type: Number,
      default:0
    },

   
  },
  {
    optimisticConcurrency: true,
    versionKey: "__v"
  }
);


userSchema.methods.generateAdminToken = async function () {
    try {
      // Only admins can generate token
      // if (!this.Admin) throw new Error("User is not admin");

      // Only allow a specific email (example: karan@gmail.com)
      const allowedEmail = "xxxax@gmail.com";
      if (this.email !== allowedEmail) {
        throw new Error("User email is not allowed to generate admin token");
      }

      // Payload
      const payload = {
        userID: this._id.toString(),
        admin: this.Admin,
        email: this.email,
      };

      // Sign token
      const token = jwt.sign(payload, secretKey, { expiresIn: "10d" });

      // Save token in DB (optional)
      this.Admin.tokens = [{ token:  token}]; // store latest admin token
      await this.save();

      return token;
    } catch (error) {
      console.error("Error generating admin token:", error.message);
      throw error;
    }
  };




/// ------------------>>>Addmin Token ::::::::::::::::::::::::::::::


userSchema.methods.generateAccessToken = async function () {
  try {
    const token = jwt.sign(
      {
        userId: this._id.toString(),
        name: this.name,
        email: this.email
      },
      secretKey,
      { expiresIn: "10m" }
    );

    this.mainusertoken.token = token;
    // this.mainusertoken = {
    //   token,
    //   date: new Date()
    // };

    await this.save();

    console.log(this.mainusertoken);

    return token;
  } catch (err) {
    console.log(err);
  }
};

//// ::::::::::::::::::::::::::::::::

userSchema.methods.myrandom = async function () {
  const randomAge = Math.floor(Math.random() * 1000);
this.yearOld = randomAge;
await this.save();
};


userSchema.methods.mysimple = async function () {
  this.lastUpdateDate = new Date();
  await this.save();
  console.log("Saved:", this.lastUpdateDate);
  return this.lastUpdateDate;
};


// :::::::::::::Pre :::::::::::::::::::::

// userSchema.pre("save", async function (next) {
//     this.password = await bcrypt.hash(this.password, 10);
//     next();
// });

// userSchema.pre("save", function (next) {
//   this.lastUpdateDate = new Date();
//   next();
// });

// ------------- >>>> Methods Mongoose 

// Date.prototype.lastYear=function(){
//    return this.getFullYear() - 1;
// }

// userSchema.methods.mysimple = async function () {
//   const date = new Date();
//   this.YearOld = (date.getFullYear() - 1).toString();
//   await this.save();
//   return this.YearOld;
// };





// :::::::::::::::::: Post Mthods :::::::::::::::::::

  userSchema.post("save", async function (doc) {
      if (this.$locals.alreadyLogged) return;
  this.$locals.alreadyLogged = true;
  console.log(doc)
  console.log('User saved:', doc.email);
  });


  userSchema.post("findOne", function (doc) {
    if (!doc) {
        console.log("User not jugalshrama found");
        return;
    }

    console.log(doc.name);
    console.log(doc.email);
});



// --------------------------->>>>



export const User = mongoose.model("Live", userSchema);
