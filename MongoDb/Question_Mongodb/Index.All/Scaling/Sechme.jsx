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


// Search
userSchema.index({ name: "text" });

// Unique login
userSchema.index({ email: 1 }, { unique: true });

// Filtering + pagination
userSchema.index({ country: 1, age: 1, _id: -1 });

userSchema.index({ country: 1, age: 1, name: 1 });

// Latest data
userSchema.index({ createdAt: -1 });

db.users.createIndex(
  { email: 1, isActive: 1 },
  { background: true }
)

// TTL (auto delete)
userSchema.index({ createdAt: 1 }, { expireAfterSeconds: 604800 });
