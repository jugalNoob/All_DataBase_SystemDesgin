import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    shortId: { 
      type: String, 
      unique: true 
    },

    name: { 
      type: String, 
      required: true 
    },

    email: { 
      type: String, 
      required: true, 
      unique: true,
      lowercase: true,
      trim: true
    },
   
});

export default  mongoose.model("Outbox",userSchema );