import mongoose from "mongoose";
  import jwt from 'jsonwebtoken';


//   const secretKey = 'jhdscukhfvehihuifvdhifvdhiuyifvdiuhvfdygugvfdyufvdg';

// import  {userTokenSchema} from '../student_schema/userToken.js'
import {updateUserSchema} from '../Login/sparated.js'
import { kMaxLength } from "node:buffer";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      maxlength:10,
    },

    email: {
      type: String,
      required: true,
      unique: true,
           maxlength:10,
    },


    Admin:{
  isAdmin: { type: Boolean, default: false },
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



// userSchema.methods.generateAccessToken = async function () {
//   try {
//     const token = jwt.sign(
//       {
//         userId: this._id.toString(),
//         name: this.name,
//         email: this.email
//       },
//       secretKey,
//       { expiresIn: "10m" }
//     );

//     this.mainusertoken.token = token;
//     // this.mainusertoken = {
//     //   token,
//     //   date: new Date()
//     // };

//     await this.save();

//     console.log(this.mainusertoken);

//     return token;
//   } catch (err) {
//     console.log(err);
//   }
// };

// //// ::::::::::::::::::::::::::::::::

// userSchema.methods.myrandom = async function () {
//   const randomAge = Math.floor(Math.random() * 1000);
// this.yearOld = randomAge;
// await this.save();
// };


// // :::::::::::::Pre :::::::::::::::::::::

// // userSchema.pre("save", async function (next) {
// //     this.password = await bcrypt.hash(this.password, 10);
// //     next();
// // });

// // userSchema.pre("save", function (next) {
// //   this.lastUpdateDate = new Date();
// //   next();
// // });

// // ------------- >>>> Methods Mongoose 

// // Date.prototype.lastYear=function(){
// //    return this.getFullYear() - 1;
// // }

// // userSchema.methods.mysimple = async function () {
// //   const date = new Date();
// //   this.YearOld = (date.getFullYear() - 1).toString();
// //   await this.save();
// //   return this.YearOld;
// // };





// // :::::::::::::::::: Post Mthods :::::::::::::::::::

//   userSchema.post("save", async function (doc) {
//       if (this.$locals.alreadyLogged) return;
//   this.$locals.alreadyLogged = true;
//   console.log(doc)
//   console.log('User saved:', doc.email);
//   });


// //   userSchema.post("findOne", function (doc) {
// //     if (!doc) {
// //         console.log("User not jugalshrama found");
// //         return;
// //     }

// //     console.log(doc.name);
// //     console.log(doc.email);
// // });



// // --------------------------->>>>



export const Login = mongoose.model("Live", userSchema);
