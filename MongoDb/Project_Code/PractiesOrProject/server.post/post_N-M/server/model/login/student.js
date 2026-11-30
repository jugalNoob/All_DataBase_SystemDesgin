

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },


   random: {
    type: Number,
    default: 0
  },

  rand:{
       type: Number,
    default: 0
  }
,

  hobbies: {
    type: [String],
    default: []
  },

  array: {
    type: [String],
    default: []
  },
    

    // logins:{[type:{count:{} , type:{count:{}}}]},

    // student:{ type:[{one:{ name:{type:String } }}] },


    logincount: {
        type: [{
            type1: {
                count: {
                  _id:false,
                    type: Number,
                    default: 0
                }
            },

            type2: {
                response: {
                        _id:false,
                    type: String,
                    enum: ["complete", "failed"],
                    default: "failed"
                }
            }
        }],

        default: () => [{
            type1: { count: 0 },
            type2: { response: "failed" }
        }]
 }
});



userSchema.pre("save", function () {
  this.random = Math.floor(Math.random() * 10);
});



userSchema.post("save", function (doc) {
  console.log("User saved:");
  console.log(doc);

});

userSchema.methods.mains = async function () {
  this.rand = Math.floor(Math.random() * 10);

  await this.save();

  return this;
};


export const schemalogin = mongoose.model("Live", userSchema);





// const updateUserSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//     //   required: true,
//       unique: true,
//       maxlength: 10,
//       trim: true
//     },

//     email: {
//       type: String,
//     //   required: true,
//       unique: true,
//       lowercase: true,
//       trim: true
//     },

//     random: {
//       type: Number,
//       min: 0,
//       max: 5,
//       default: 0
//     },

//     array: [
//       {
//         name: {
//           type: String,
//         //   required: true
//         }
//       }
//     ],

//     arrobjec: [
//       {
//         student_1: {
//           name: {
//             type: String
//           }
//         },

//         student_2: {
//           name: {
//             type: String
//           }
//         }
//       }
//     ]
//   },
//   {
//     timestamps: true
//   }
// );

