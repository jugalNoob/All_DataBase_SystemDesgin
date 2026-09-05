Yes — in Mongoose, the equivalent is a schema with ObjectId references to the User collection.

import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    message: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;
Your SQL vs Mongoose
SQL                         Mongoose
------------------------------------------------
from_id → users.id          from → ObjectId
to_id   → users.id          to   → ObjectId
message VARCHAR             message: String
FOREIGN KEY                 ref: "User"

Then you can use populate():

const messages = await Message.find()
  .populate("from")
  .populate("to");

This gives you the sender and receiver user information instead of only their ObjectIds.

Small correction: you wrote id for the receiver. Better use to, because the message has two users:

from: sender
to: receiver