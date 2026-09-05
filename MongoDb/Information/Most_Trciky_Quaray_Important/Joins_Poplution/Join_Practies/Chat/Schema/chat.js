import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  from: {
    type: String,
    ref: "User",
    required: true
  },

  to: {
    type: String,
    ref: "User",
    required: true
  },

  messages: [
    {
      message: {
        type: String,
        required: true
      },

      time: {
        type: Date,
        default: Date.now
      }
    },
{
 status: {
  type: String,
  enum: ["pending", "error", "complete"],
  default: "pending"
}
}
  ]

}, { timestamps: true });

const Message = mongoose.model("Message", messageSchema);

export default Message;