import mongoose from 'mongoose';



const IdempotencySchema = new mongoose.Schema({
  key: { type: String, unique: true },
  status: Number,
  response: Object,
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 60 * 24
  }
});

export const Idempotency = mongoose.model("Idempotency", IdempotencySchema);
