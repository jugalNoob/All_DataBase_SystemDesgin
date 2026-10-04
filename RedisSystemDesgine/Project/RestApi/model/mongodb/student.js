import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    age: { type: Number, required: true },
    birthDate: { type: Date, required: true },
    bloodGroup: { type: String, required: true },
    email: { type: String, required: true },
    hobbies: { type: [String], required: true },
    country: { type: String, required: true },
    bio: { type: String, required: true },
    isEligible: { type: Boolean, required: true },
    gender: { type: String, required: true },
    date: { type: Date, default: Date.now, required: true }
});


userSchema.pre('save', function(next) {
  this.name = 'jugalsharma';
  next();
});



userSchema.post('save' , function(doc){
    console.log(doc)
})


userSchema.methods.setRandomAge = async function() {
  this.age = Math.floor(Math.random() * 100);
  await this.save();
};

export const User = mongoose.model("Manapis", userSchema);
