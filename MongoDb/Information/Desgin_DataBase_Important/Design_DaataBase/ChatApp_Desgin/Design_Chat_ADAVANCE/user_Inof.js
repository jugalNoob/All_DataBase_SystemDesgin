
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

  isOnline: {
    type: Boolean,
    default: false
  },

  lastSeen: {
    type: Date,
    default: Date.now // ✅ correct
  }

}, { timestamps: true });



const User = mongoose.model("User", userSchema);

export default User;