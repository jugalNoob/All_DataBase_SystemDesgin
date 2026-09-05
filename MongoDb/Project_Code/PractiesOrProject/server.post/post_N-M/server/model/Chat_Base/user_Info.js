
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({


  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true, // 🔥 important
    lowercase: true,
    trim: true
  },


}, { timestamps: true });



const User = mongoose.model("Usermessage", userSchema);

export default User;