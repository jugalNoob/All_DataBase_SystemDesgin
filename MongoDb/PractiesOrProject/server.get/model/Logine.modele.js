import  mongoose from  'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },       // unique name
  email: { type: String, required: true },      // unique email
  date: { type: Date, default: Date.now, required: true }
});





 export const RegisterGet = mongoose.model("Live", userSchema);

