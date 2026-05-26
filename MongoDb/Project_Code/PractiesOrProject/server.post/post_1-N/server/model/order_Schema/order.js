import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  product: { type: String, required: true }
});


export const orders= mongoose.model("Order", orderSchema);

// module.exports = mongoose.model("Order", orderSchema);





