import mongoose from "mongoose";

const usersSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },
  countpay:{
    type:Number,
    unique:true,
    default:0
  }
});

export const User = mongoose.model("User", usersSchema);