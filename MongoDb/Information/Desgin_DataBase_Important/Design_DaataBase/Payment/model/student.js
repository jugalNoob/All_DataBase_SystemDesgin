import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
 userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Usermessage",
  required: true
},

    orderId: {
      type: String,
      required: true,
      unique: true
    },

    paymentId: {
      type: String,
      default: null
    },

    amount: {
      type: Number,
      required: true
    },

    currency: {
      type: String,
      default: "INR"
    },

    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED", "REFUNDED"],
      default: "PENDING"
    },

    method: {
      type: String,
      default: null
    },

    razorpaySignature: {
      type: String,
      default: null
    },

    receipt: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

export const Payment = mongoose.model("Payment", paymentSchema);