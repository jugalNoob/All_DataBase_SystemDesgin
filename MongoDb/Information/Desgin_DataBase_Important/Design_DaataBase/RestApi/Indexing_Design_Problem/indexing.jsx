

userSchema.index({ price: 1, age: 1, isEligible: 1 ,hobby:1 });

userSchema.index({price: 1, age: 1})

userSchema.index({isEligible: 1 ,hobby:1})




userSchema.index({ name: "text" });

userSchema.index({ country: 1, price: 1, _id: 1 });

userSchema.index({ country: 1, age: 1, _id: 1 });

userSchema.index({ email: 1 }, { unique: true });

userSchema.index({ date: -1 });


import  mongoose from  'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },       // unique name
  price: { type: Number, required: true },
  age: { type: Number, required: true },
  birthDate: { type: Date, required: true },
  bloodGroup: { type: String, required: true },
  email: { type: String, required: true },      // unique email
  hobbies: { type: [String], required: true },
  country: { type: String, required: true },
  bio: { type: String, required: true },
  isEligible: { type: Boolean, required: true },
  gender: { type: String, required: true },
  date: { type: Date, default: Date.now, required: true }
});


