import mongoose from "mongoose";


const updateUserSchema = new mongoose.Schema(
  {
   loginAttempts: {
      type: Number,
      default: 0
    },

    blockedUntil: {
      type: Date,
      default: null
    },

    process: {
      type: String,
      enum: ["PENDING", "BLOCKED" ,  "ERROR", "COMPLETED"],
      default: "PENDING"
    },

    status: {
      type: String,
      enum: ["INACTIVE", "ACTIVE"],
      default: "INACTIVE"
    },

    updateCount: {
      type: Number,
      default: 0
    }
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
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

    formSubmitTime: {
      type: Date,
      default: Date.now
    },

   usersupdate: {
    type: updateUserSchema,
    default: () => ({})
},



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

