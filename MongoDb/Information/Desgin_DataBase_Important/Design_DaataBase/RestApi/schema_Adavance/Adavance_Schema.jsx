const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      unique: true 
    },

    age: {
      type: Number,
      min: 18,
      max: 100
    },




    salary: {
      type: Number,
      default: 0
    },



    // Simple Array
    hobbies: [{
      type: String,
      required:true
    }],
  hobbies: { type: [String], required: true },




    // Array of Objects
    tasks: [
      {
        title: {
          type: String,
          required: true
        },

        hours: {
          type: Number,
          default: 0
        },

        completed: {
          type: Boolean,
          default: false
        }
      }
    ],



    // Nested Object
    address: {
      city: String,
      state: String,
      country: String,
      pinCode: Number
    },



    // Enum Example
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"]
    },



  gender: { type: String, required: true },



    // Process Status :::::::::::::::::::::::::::::::::::::

    processStatus: {
      type: String,
      enum: [
        "pending",
        "processing",
        "success",
        "failed"
      ],
      default: "pending"
    },

    // Payment Status
    paymentStatus: {
      type: String,
      enum: [
        "pending",
        "paid",
        "failed",
        "refunded"
      ],
      default: "pending"
    },




    isActive: {
      type: Boolean,
      default: true
    },




    // ----------------->>

    lastLogin: Date,

    profileImage: String,

    loginCount: {
      type: Number,
      default: 0
    },

    tags: [String],

    skills: [
      {
        name: String,
        experience: Number
      }
    ],
    

    useraddress:[
      {mainaddress:{
        type:String,
        require:true
      } }
   ,
       {

        secondaddress:{
   type:String,
        require:true
        },

       }],
    
    date: { type: Date, default: Date.now, required: true },



  

  {
    timestamps: true
  }

  
);

module.exports = mongoose.model("Order", orderSchema);