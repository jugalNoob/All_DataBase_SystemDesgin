const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },

  email: { type: String, required: true, unique: true, lowercase: true },

  password: { type: String, required: true, select: false },

  age: { type: Number, min: 18 },

  role: { type: String, enum: ["user", "admin"], default: "user" },

  isActive: { type: Boolean, default: true },

  address: {
    city: String,
    state: String
  },

  orders: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order"
    }
  ]
}, {
  timestamps: true
});
