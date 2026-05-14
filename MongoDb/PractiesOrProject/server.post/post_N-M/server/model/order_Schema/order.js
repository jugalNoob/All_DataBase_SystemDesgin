// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },
//   product: { type: String, required: true }
// });


// export const orders= mongoose.model("Order", orderSchema);


const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
      },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true } // snapshot
    }
  ],

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);


// module.exports = mongoose.model("Order", orderSchema);





