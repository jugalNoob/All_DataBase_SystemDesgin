
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true }
});


export  const user= mongoose.model("User", userSchema);
// module.exports = mongoose.model("User", userSchema);